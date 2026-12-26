import { Minus, Plus } from "lucide-react";

import { cn } from "@/lib/utils";

interface QuantityStepperProps {
  name: string;
  quantity: number;
  onAdd: () => void;
  onDecrement: () => void;
  compactMobile?: boolean;
}

export function QuantityStepper({
  name,
  quantity,
  onAdd,
  onDecrement,
  compactMobile = false,
}: QuantityStepperProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full bg-secondary text-secondary-foreground",
        compactMobile ? "h-7 w-full justify-between sm:h-10 sm:w-auto" : "h-10",
      )}
    >
      <button
        type="button"
        onClick={onDecrement}
        aria-label={`Remover um ${name}`}
        className={cn(
          "grid cursor-pointer place-items-center rounded-full transition-colors hover:bg-primary hover:text-primary-foreground",
          compactMobile ? "size-7 sm:size-10" : "size-10",
        )}
      >
        <Minus className={compactMobile ? "size-3 sm:size-4" : "size-4"} />
      </button>
      <span
        className={cn(
          "text-center font-bold tabular-nums",
          compactMobile ? "min-w-4 text-xs sm:min-w-6 sm:text-sm" : "min-w-6 text-sm",
        )}
        aria-live="polite"
      >
        {quantity}
      </span>
      <button
        type="button"
        onClick={onAdd}
        aria-label={`Adicionar mais um ${name}`}
        className={cn(
          "grid cursor-pointer place-items-center rounded-full transition-colors hover:bg-primary hover:text-primary-foreground",
          compactMobile ? "size-7 sm:size-10" : "size-10",
        )}
      >
        <Plus className={compactMobile ? "size-3 sm:size-4" : "size-4"} />
      </button>
    </div>
  );
}
