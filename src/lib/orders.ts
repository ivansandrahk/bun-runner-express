import { z } from "zod";

import type { CartLine, FulfillmentMode, OrderStatus, PaymentMethod } from "@/lib/cart";

export const ORDER_STATUSES = [
  "novo",
  "em_preparo",
  "saiu_para_entrega",
  "concluido",
  "cancelado",
] as const satisfies readonly OrderStatus[];

export const orderInputSchema = z.object({
  items: z
    .array(z.object({ id: z.string().min(1).max(60), quantity: z.number().int().min(1).max(50) }))
    .min(1)
    .max(40),
  details: z.object({
    customerName: z.string().max(80),
    phone: z.string().max(20),
    mode: z.enum(["entrega", "retirada"]),
    address: z.string().max(200),
    payment: z.enum(["pix", "cartao", "dinheiro"]),
    changeFor: z.string().max(20),
    notes: z.string().max(300),
  }),
});

export const statusUpdateSchema = z.object({
  id: z.string().uuid(),
  status: z.enum(ORDER_STATUSES),
});

export interface PanelOrder {
  id: string;
  orderNumber: number;
  customerName: string;
  phone: string;
  mode: FulfillmentMode;
  address: string;
  payment: PaymentMethod;
  changeFor: string;
  notes: string;
  items: CartLine[];
  subtotalCents: number;
  deliveryCents: number;
  totalCents: number;
  status: OrderStatus;
  createdAt: string;
}

const rowSchema = z.object({
  id: z.string(),
  order_number: z.number(),
  customer_name: z.string(),
  phone: z.string(),
  mode: z.enum(["entrega", "retirada"]),
  address: z.string(),
  payment: z.enum(["pix", "cartao", "dinheiro"]),
  change_for: z.string(),
  notes: z.string(),
  items: z.array(
    z.object({
      id: z.string(),
      name: z.string(),
      priceCents: z.number(),
      quantity: z.number(),
    }),
  ),
  subtotal_cents: z.number(),
  delivery_cents: z.number(),
  total_cents: z.number(),
  status: z.enum(ORDER_STATUSES),
  created_at: z.string(),
});

export function toPanelOrder(row: unknown): PanelOrder {
  const r = rowSchema.parse(row);
  return {
    id: r.id,
    orderNumber: r.order_number,
    customerName: r.customer_name,
    phone: r.phone,
    mode: r.mode,
    address: r.address,
    payment: r.payment,
    changeFor: r.change_for,
    notes: r.notes,
    items: r.items,
    subtotalCents: r.subtotal_cents,
    deliveryCents: r.delivery_cents,
    totalCents: r.total_cents,
    status: r.status,
    createdAt: r.created_at,
  };
}
