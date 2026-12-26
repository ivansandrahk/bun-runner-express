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
    <article className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-primary/50 sm:rounded-2xl">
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
          <span className="absolute left-1.5 top-1.5 max-w-[calc(100%-0.75rem)] truncate rounded-full bg-accent px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-accent-foreground sm:left-3 sm:top-3 sm:px-3 sm:py-1 sm:text-xs">
            {item.tag}
          </span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col gap-1 p-2 sm:gap-2 sm:p-5">
        <h3 className="line-clamp-2 font-display text-[13px] uppercase leading-tight tracking-wide sm:line-clamp-none sm:text-2xl">
          {item.name}
        </h3>
        <p className="line-clamp-2 flex-1 text-[10px] leading-snug text-muted-foreground sm:line-clamp-none sm:text-sm sm:leading-relaxed">
          {item.description}
        </p>
        <div className="mt-1.5 flex flex-col items-stretch gap-1.5 sm:mt-3 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
          <span className="text-xs font-bold text-primary sm:text-xl">
            {formatBRL(item.priceCents)}
          </span>
          {quantity > 0 ? (
            <QuantityStepper
              name={item.name}
              quantity={quantity}
              onAdd={() => add(item.id)}
              onDecrement={() => decrement(item.id)}
              compactMobile
            />
          ) : (
            <Button
              variant="ember"
              className="h-7 w-full gap-1 rounded-full px-2 text-[11px] sm:h-10 sm:w-auto sm:gap-2 sm:px-5 sm:text-sm [&_svg]:size-3 sm:[&_svg]:size-4"
              onClick={() => add(item.id)}
              aria-label={`Adicionar ${item.name}`}
            >
              <Plus /> <span>Adicionar</span>
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
