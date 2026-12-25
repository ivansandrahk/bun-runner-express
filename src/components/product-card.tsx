import { Plus } from "lucide-react";

import { useCart } from "@/components/cart-context";
import { QuantityStepper } from "@/components/quantity-stepper";
import { Button } from "@/components/ui/button";
import { formatBRL } from "@/lib/cart";
import type { MenuItem } from "@/lib/menu";

export function ProductCard({ item }: { item: MenuItem }) {
  const { quantityOf, add, decrement } = useCart();
  const quantity = quantityOf(item.id);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-primary/50">
      <div className="relative aspect-4/3 overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          width={720}
          height={720}
          className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {item.tag ? (
          <span className="absolute left-3 top-3 rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-wide text-accent-foreground">
            {item.tag}
          </span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <h3 className="font-display text-2xl uppercase leading-tight tracking-wide">{item.name}</h3>
        <p className="flex-1 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
        <div className="mt-3 flex items-center justify-between gap-3">
          <span className="text-xl font-bold text-primary">{formatBRL(item.priceCents)}</span>
          {quantity > 0 ? (
            <QuantityStepper
              name={item.name}
              quantity={quantity}
              onAdd={() => add(item.id)}
              onDecrement={() => decrement(item.id)}
            />
          ) : (
            <Button
              variant="ember"
              className="h-10 rounded-full px-5"
              onClick={() => add(item.id)}
              aria-label={`Adicionar ${item.name}`}
            >
              <Plus /> Adicionar
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
