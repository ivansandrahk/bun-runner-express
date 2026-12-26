import { Plus } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { useCart } from "@/components/cart-context";
import { QuantityStepper } from "@/components/quantity-stepper";
import { Button } from "@/components/ui/button";
import { formatBRL } from "@/lib/cart";
import type { MenuItem } from "@/lib/menu";
import { cn } from "@/lib/utils";

export function ProductCard({ item }: { item: MenuItem }) {
  const { quantityOf, add, decrement } = useCart();
  const quantity = quantityOf(item.id);
  const imgRef = useRef<HTMLImageElement>(null);
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setImageLoaded(true);
    }
  }, [item.image]);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-primary/50">
      <div className="relative aspect-4/3 overflow-hidden bg-muted">
        <div
          aria-hidden="true"
          className={cn(
            "skeleton-shimmer pointer-events-none absolute inset-0 transition-opacity duration-300 motion-reduce:transition-none",
            imageLoaded ? "opacity-0" : "opacity-100",
          )}
        />
        <img
          ref={imgRef}
          src={item.image}
          alt={item.name}
          loading="lazy"
          width={720}
          height={720}
          onLoad={() => setImageLoaded(true)}
          onError={() => setImageLoaded(true)}
          className={cn(
            "size-full object-cover transition-[opacity,transform] duration-300 group-hover:scale-105 motion-reduce:transition-none",
            imageLoaded ? "opacity-100" : "opacity-0",
          )}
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
