export type FulfillmentMode = "entrega" | "retirada";
export type PaymentMethod = "pix" | "cartao" | "dinheiro";

export interface CartLine {
  id: string;
  name: string;
  priceCents: number;
  quantity: number;
}

export interface OrderDetails {
  customerName: string;
  phone: string;
  mode: FulfillmentMode;
  address: string;
  payment: PaymentMethod;
  changeFor: string;
  notes: string;
}

export interface OrderTotals {
  subtotalCents: number;
  deliveryCents: number;
  totalCents: number;
}

const PAYMENT_LABELS: Record<PaymentMethod, string> = {
  pix: "Pix",
  cartao: "Cartão na entrega",
  dinheiro: "Dinheiro",
};

export function formatBRL(cents: number): string {
  const value = (cents / 100).toFixed(2).replace(".", ",");
  return `R$ ${value.replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`;
}

export function countItems(lines: CartLine[]): number {
  return lines.reduce((sum, line) => sum + line.quantity, 0);
}

/** A taxa de entrega só entra quando o pedido é para entrega e há itens. */
export function computeTotals(
  lines: CartLine[],
  mode: FulfillmentMode,
  deliveryFeeCents: number,
): OrderTotals {
  const subtotalCents = lines.reduce((sum, line) => sum + line.priceCents * line.quantity, 0);
  const deliveryCents = mode === "entrega" && subtotalCents > 0 ? deliveryFeeCents : 0;
  return { subtotalCents, deliveryCents, totalCents: subtotalCents + deliveryCents };
}

export function validateOrder(lines: CartLine[], details: OrderDetails): string | null {
  if (lines.length === 0) return "Sua sacola está vazia.";
  if (details.customerName.trim().length < 2) return "Informe seu nome.";
  if (details.phone.replace(/\D/g, "").length < 10) return "Informe um telefone com DDD.";
  if (details.mode === "entrega" && details.address.trim().length < 8) {
    return "Informe o endereço completo para entrega.";
  }
  return null;
}

export function buildOrderMessage(
  storeName: string,
  lines: CartLine[],
  details: OrderDetails,
  deliveryFeeCents: number,
): string {
  const totals = computeTotals(lines, details.mode, deliveryFeeCents);
  const out: string[] = [`*Novo pedido — ${storeName}*`, ""];
  for (const line of lines) {
    out.push(`${line.quantity}x ${line.name} — ${formatBRL(line.priceCents * line.quantity)}`);
  }
  out.push("", `Subtotal: ${formatBRL(totals.subtotalCents)}`);
  if (details.mode === "entrega") out.push(`Entrega: ${formatBRL(totals.deliveryCents)}`);
  out.push(`*Total: ${formatBRL(totals.totalCents)}*`, "");
  out.push(`Cliente: ${details.customerName.trim()}`, `Telefone: ${details.phone.trim()}`);
  if (details.mode === "entrega") {
    out.push(`Entrega em: ${details.address.trim()}`);
  } else {
    out.push("Retirada no balcão");
  }
  out.push(`Pagamento: ${PAYMENT_LABELS[details.payment]}`);
  if (details.payment === "dinheiro" && details.changeFor.trim()) {
    out.push(`Troco para: ${details.changeFor.trim()}`);
  }
  if (details.notes.trim()) out.push(`Observações: ${details.notes.trim()}`);
  return out.join("\n");
}

export function buildWhatsAppUrl(whatsappNumber: string, message: string): string {
  const digits = whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export type OrderStatus = "novo" | "em_preparo" | "saiu_para_entrega" | "concluido" | "cancelado";

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  novo: "Novo",
  em_preparo: "Em preparo",
  saiu_para_entrega: "Saiu para entrega",
  concluido: "Concluído",
  cancelado: "Cancelado",
};

export const PAYMENT_SHORT_LABELS: Record<PaymentMethod, string> = {
  pix: "Pix",
  cartao: "Cartão",
  dinheiro: "Dinheiro",
};

export function isOpenStatus(status: OrderStatus): boolean {
  return status !== "concluido" && status !== "cancelado";
}

/** Próxima etapa do pedido; retirada pula "saiu para entrega". Finalizados não avançam. */
export function nextStatus(status: OrderStatus, mode: FulfillmentMode): OrderStatus | null {
  if (status === "novo") return "em_preparo";
  if (status === "em_preparo") return mode === "entrega" ? "saiu_para_entrega" : "concluido";
  if (status === "saiu_para_entrega") return "concluido";
  return null;
}

/**
 * Monta as linhas do pedido com nome e preço do cardápio, nunca os enviados pelo navegador.
 * Devolve null se algum item não existe ou a quantidade é inválida.
 */
export function priceOrderItems(
  items: { id: string; quantity: number }[],
  findItem: (id: string) => { name: string; priceCents: number } | undefined,
): CartLine[] | null {
  const quantities = new Map<string, number>();
  for (const { id, quantity } of items) {
    if (!Number.isInteger(quantity) || quantity < 1) return null;
    quantities.set(id, (quantities.get(id) ?? 0) + quantity);
  }
  const lines: CartLine[] = [];
  for (const [id, quantity] of quantities) {
    const item = findItem(id);
    if (!item) return null;
    lines.push({ id, name: item.name, priceCents: item.priceCents, quantity });
  }
  return lines;
}
