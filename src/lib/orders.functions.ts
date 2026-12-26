import { createServerFn } from "@tanstack/react-start";

import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { computeTotals, priceOrderItems, validateOrder } from "@/lib/cart";
import { findMenuItem } from "@/lib/menu";
import { orderInputSchema, statusUpdateSchema, toPanelOrder, type PanelOrder } from "@/lib/orders";
import { STORE } from "@/lib/store-config";

type CreateOrderResult = { ok: true; orderNumber: number } | { ok: false; error: string };

/** Público: o cliente envia só os itens e seus dados; preços e total são calculados aqui. */
export const createOrder = createServerFn({ method: "POST" })
  .inputValidator((data) => orderInputSchema.parse(data))
  .handler(async ({ data }): Promise<CreateOrderResult> => {
    const lines = priceOrderItems(data.items, findMenuItem);
    if (!lines) return { ok: false, error: "Um item da sacola não está mais no cardápio." };
    const problem = validateOrder(lines, data.details);
    if (problem) return { ok: false, error: problem };

    const { details } = data;
    const totals = computeTotals(lines, details.mode, STORE.deliveryFeeCents);
    // A tabela de pedidos não aceita escrita do navegador; só este servidor grava, já validado.
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: row, error } = await supabaseAdmin
      .from("orders")
      .insert({
        customer_name: details.customerName.trim(),
        phone: details.phone.trim(),
        mode: details.mode,
        address: details.mode === "entrega" ? details.address.trim() : "",
        payment: details.payment,
        change_for: details.payment === "dinheiro" ? details.changeFor.trim() : "",
        notes: details.notes.trim(),
        items: lines.map((line) => ({ ...line })),
        subtotal_cents: totals.subtotalCents,
        delivery_cents: totals.deliveryCents,
        total_cents: totals.totalCents,
      })
      .select("order_number")
      .single();
    if (error || !row) {
      console.error("createOrder failed", error);
      return { ok: false, error: "Não foi possível registrar o pedido. Tente de novo." };
    }
    return { ok: true, orderNumber: row.order_number };
  });

export interface PanelData {
  allowed: boolean;
  orders: PanelOrder[];
}

/** Só o dono: a primeira conta que entra vira a dona; as demais recebem allowed=false. */
export const getPanelData = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }): Promise<PanelData> => {
    const { data: allowed, error: accessError } = await context.supabase.rpc("claim_first_admin");
    if (accessError) throw new Error("Não foi possível verificar o acesso ao painel.");
    if (!allowed) return { allowed: false, orders: [] };

    const { data: rows, error } = await context.supabase
      .from("orders")
      .select(
        "id, order_number, customer_name, phone, mode, address, payment, change_for, notes, items, subtotal_cents, delivery_cents, total_cents, status, created_at",
      )
      .order("created_at", { ascending: false })
      .order("id", { ascending: false })
      .limit(150);
    if (error) throw new Error("Não foi possível carregar os pedidos.");
    return { allowed: true, orders: rows.map(toPanelOrder) };
  });

export const updateOrderStatus = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data) => statusUpdateSchema.parse(data))
  .handler(async ({ data, context }): Promise<{ ok: boolean }> => {
    // A regra de acesso do banco só deixa o dono alterar; outra conta não atinge nenhuma linha.
    const { data: rows, error } = await context.supabase
      .from("orders")
      .update({ status: data.status, updated_at: new Date().toISOString() })
      .eq("id", data.id)
      .select("id");
    if (error) throw new Error("Não foi possível atualizar o pedido.");
    return { ok: rows.length > 0 };
  });
