import { useState } from "react";
import type { FormEvent } from "react";
import { MessageCircle, ShoppingBag, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { useCart } from "@/components/cart-context";
import { QuantityStepper } from "@/components/quantity-stepper";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import {
  buildOrderMessage,
  buildWhatsAppUrl,
  computeTotals,
  formatBRL,
  validateOrder,
  type FulfillmentMode,
  type OrderDetails,
  type PaymentMethod,
} from "@/lib/cart";
import { STORE } from "@/lib/store-config";
import { cn } from "@/lib/utils";

const MODES: { value: FulfillmentMode; label: string }[] = [
  { value: "entrega", label: "Entrega" },
  { value: "retirada", label: "Retirada" },
];

const PAYMENTS: { value: PaymentMethod; label: string }[] = [
  { value: "pix", label: "Pix" },
  { value: "cartao", label: "Cartão" },
  { value: "dinheiro", label: "Dinheiro" },
];

interface SegmentedProps<T extends string> {
  label: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}

function Segmented<T extends string>({ label, options, value, onChange }: SegmentedProps<T>) {
  return (
    <div role="radiogroup" aria-label={label} className="flex gap-1 rounded-full bg-secondary p-1">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          role="radio"
          aria-checked={value === option.value}
          onClick={() => onChange(option.value)}
          className={cn(
            "h-9 flex-1 cursor-pointer rounded-full text-sm font-semibold transition-colors",
            value === option.value
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

const EMPTY_DETAILS: OrderDetails = {
  customerName: "",
  phone: "",
  mode: "entrega",
  address: "",
  payment: "pix",
  changeFor: "",
  notes: "",
};

export function CartSheet() {
  const { lines, isOpen, setOpen, add, decrement, remove, clear } = useCart();
  const [details, setDetails] = useState<OrderDetails>(EMPTY_DETAILS);
  const [error, setError] = useState<string | null>(null);

  const totals = computeTotals(lines, details.mode, STORE.deliveryFeeCents);
  const update = (patch: Partial<OrderDetails>) => {
    setDetails((prev) => ({ ...prev, ...patch }));
    setError(null);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const problem = validateOrder(lines, details);
    if (problem) {
      setError(problem);
      return;
    }
    const message = buildOrderMessage(STORE.name, lines, details, STORE.deliveryFeeCents);
    window.open(buildWhatsAppUrl(STORE.whatsappNumber, message), "_blank", "noopener,noreferrer");
    clear();
    setOpen(false);
    toast.success("Pedido pronto no WhatsApp", {
      description: "Toque em enviar na conversa para confirmar.",
    });
  };

  return (
    <Sheet open={isOpen} onOpenChange={setOpen}>
      <SheetContent className="flex w-full flex-col gap-0 p-0 sm:max-w-md">
        <SheetHeader className="border-b border-border px-6 py-5 text-left">
          <SheetTitle className="font-display text-3xl uppercase tracking-wide">
            Sua sacola
          </SheetTitle>
          <SheetDescription>Confira os itens e envie o pedido pelo WhatsApp.</SheetDescription>
        </SheetHeader>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <span className="grid size-16 place-items-center rounded-full bg-secondary text-primary">
              <ShoppingBag className="size-7" />
            </span>
            <p className="text-muted-foreground">Sua sacola está vazia. Que tal um burger?</p>
            <Button variant="ember" className="rounded-full" onClick={() => setOpen(false)}>
              Ver cardápio
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="flex min-h-0 flex-1 flex-col">
            <div className="flex-1 space-y-6 overflow-y-auto px-6 py-5">
              <ul className="space-y-4">
                {lines.map((line) => (
                  <li
                    key={line.id}
                    className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-semibold">{line.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {formatBRL(line.priceCents * line.quantity)}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1">
                      <QuantityStepper
                        name={line.name}
                        quantity={line.quantity}
                        onAdd={() => add(line.id)}
                        onDecrement={() => decrement(line.id)}
                      />
                      <button
                        type="button"
                        onClick={() => remove(line.id)}
                        aria-label={`Tirar ${line.name} da sacola`}
                        className="grid size-10 cursor-pointer place-items-center rounded-full text-muted-foreground transition-colors hover:text-destructive"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="space-y-4 border-t border-border pt-5">
                <Segmented
                  label="Como receber"
                  options={MODES}
                  value={details.mode}
                  onChange={(mode) => update({ mode })}
                />
                <div className="space-y-2">
                  <Label htmlFor="order-name">Seu nome</Label>
                  <Input
                    id="order-name"
                    autoComplete="name"
                    maxLength={80}
                    value={details.customerName}
                    onChange={(e) => update({ customerName: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="order-phone">Telefone</Label>
                  <Input
                    id="order-phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="(00) 00000-0000"
                    maxLength={20}
                    value={details.phone}
                    onChange={(e) => update({ phone: e.target.value })}
                  />
                </div>
                {details.mode === "entrega" ? (
                  <div className="space-y-2">
                    <Label htmlFor="order-address">Endereço de entrega</Label>
                    <Textarea
                      id="order-address"
                      autoComplete="street-address"
                      placeholder="Rua, número, bairro e complemento"
                      rows={2}
                      maxLength={200}
                      value={details.address}
                      onChange={(e) => update({ address: e.target.value })}
                    />
                  </div>
                ) : null}
                <div className="space-y-2">
                  <Label>Pagamento</Label>
                  <Segmented
                    label="Forma de pagamento"
                    options={PAYMENTS}
                    value={details.payment}
                    onChange={(payment) => update({ payment })}
                  />
                </div>
                {details.payment === "dinheiro" ? (
                  <div className="space-y-2">
                    <Label htmlFor="order-change">Troco para quanto? (opcional)</Label>
                    <Input
                      id="order-change"
                      inputMode="decimal"
                      placeholder="Ex.: R$ 100"
                      maxLength={20}
                      value={details.changeFor}
                      onChange={(e) => update({ changeFor: e.target.value })}
                    />
                  </div>
                ) : null}
                <div className="space-y-2">
                  <Label htmlFor="order-notes">Observações (opcional)</Label>
                  <Textarea
                    id="order-notes"
                    placeholder="Ex.: sem picles, ponto da carne…"
                    rows={2}
                    maxLength={300}
                    value={details.notes}
                    onChange={(e) => update({ notes: e.target.value })}
                  />
                </div>
              </div>
            </div>

            <div className="space-y-3 border-t border-border bg-card px-6 py-5">
              <dl className="space-y-1 text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <dt>Subtotal</dt>
                  <dd>{formatBRL(totals.subtotalCents)}</dd>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <dt>Entrega</dt>
                  <dd>{details.mode === "entrega" ? formatBRL(totals.deliveryCents) : "Grátis"}</dd>
                </div>
                <div className="flex justify-between pt-1 text-lg font-bold">
                  <dt>Total</dt>
                  <dd data-testid="cart-total">{formatBRL(totals.totalCents)}</dd>
                </div>
              </dl>
              {error ? (
                <p role="alert" className="text-sm font-medium text-destructive">
                  {error}
                </p>
              ) : null}
              <Button type="submit" variant="ember" size="xl" className="w-full">
                <MessageCircle /> Enviar pedido pelo WhatsApp
              </Button>
            </div>
          </form>
        )}
      </SheetContent>
    </Sheet>
  );
}
