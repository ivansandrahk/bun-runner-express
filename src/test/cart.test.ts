import { describe, expect, it } from "vitest";

import {
  buildOrderMessage,
  buildWhatsAppUrl,
  computeTotals,
  formatBRL,
  nextStatus,
  priceOrderItems,
  validateOrder,
  type CartLine,
  type OrderDetails,
} from "@/lib/cart";

const lines: CartLine[] = [
  { id: "classico", name: "Clássico Brasa", priceCents: 2890, quantity: 2 },
  { id: "refri", name: "Refrigerante Lata", priceCents: 700, quantity: 1 },
];

const details: OrderDetails = {
  customerName: "Ana",
  phone: "(11) 91234-5678",
  mode: "entrega",
  address: "Rua das Flores, 100",
  payment: "dinheiro",
  changeFor: "R$ 100",
  notes: "Sem picles",
};

describe("cart", () => {
  it("adds the delivery fee only for delivery orders", () => {
    expect(computeTotals(lines, "entrega", 600)).toEqual({
      subtotalCents: 6480,
      deliveryCents: 600,
      totalCents: 7080,
    });
    expect(computeTotals(lines, "retirada", 600).totalCents).toBe(6480);
    expect(computeTotals([], "entrega", 600).totalCents).toBe(0);
  });

  it("formats prices in reais", () => {
    expect(formatBRL(2890)).toBe("R$ 28,90");
    expect(formatBRL(123456)).toBe("R$ 1.234,56");
  });

  it("requires an address only for delivery", () => {
    expect(validateOrder(lines, { ...details, address: "" })).toMatch(/endereço/);
    expect(validateOrder(lines, { ...details, address: "", mode: "retirada" })).toBeNull();
    expect(validateOrder([], details)).toMatch(/vazia/);
  });

  it("writes the order with items, total and customer data", () => {
    const message = buildOrderMessage("Brasa Burger", lines, details, 600);
    expect(message).toContain("2x Clássico Brasa — R$ 57,80");
    expect(message).toContain("*Total: R$ 70,80*");
    expect(message).toContain("Entrega em: Rua das Flores, 100");
    expect(message).toContain("Troco para: R$ 100");
    expect(message).toContain("Observações: Sem picles");
  });

  it("builds a WhatsApp link with only the digits of the number", () => {
    expect(buildWhatsAppUrl("+55 (11) 91234-5678", "Olá, pedido")).toBe(
      "https://wa.me/5511912345678?text=Ol%C3%A1%2C%20pedido",
    );
  });

  it("prices an order from the menu, never from what the browser sent", () => {
    const menu = (id: string) =>
      id === "classico" ? { name: "Clássico Brasa", priceCents: 2890 } : undefined;
    expect(
      priceOrderItems(
        [
          { id: "classico", quantity: 1 },
          { id: "classico", quantity: 2 },
        ],
        menu,
      ),
    ).toEqual([{ id: "classico", name: "Clássico Brasa", priceCents: 2890, quantity: 3 }]);
    expect(priceOrderItems([{ id: "inexistente", quantity: 1 }], menu)).toBeNull();
    expect(priceOrderItems([{ id: "classico", quantity: 0 }], menu)).toBeNull();
  });

  it("moves an order step by step and skips delivery for pickup", () => {
    expect(nextStatus("novo", "entrega")).toBe("em_preparo");
    expect(nextStatus("em_preparo", "entrega")).toBe("saiu_para_entrega");
    expect(nextStatus("em_preparo", "retirada")).toBe("concluido");
    expect(nextStatus("saiu_para_entrega", "entrega")).toBe("concluido");
    expect(nextStatus("concluido", "entrega")).toBeNull();
    expect(nextStatus("cancelado", "retirada")).toBeNull();
  });
});
