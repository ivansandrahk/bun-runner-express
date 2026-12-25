import { Minus, Plus } from "lucide-react";

interface QuantityStepperProps {
  name: string;
  quantity: number;
  onAdd: () => void;
  onDecrement: () => void;
}

export function QuantityStepper({ name, quantity, onAdd, onDecrement }: QuantityStepperProps) {
  return (
    <div className="inline-flex h-10 items-center rounded-full bg-secondary text-secondary-foreground">
      <button
        type="button"
        onClick={onDecrement}
        aria-label={`Remover um ${name}`}
        className="grid size-10 cursor-pointer place-items-center rounded-full transition-colors hover:bg-primary hover:text-primary-foreground"
      >
        <Minus className="size-4" />
      </button>
      <span className="min-w-6 text-center text-sm font-bold tabular-nums" aria-live="polite">
        {quantity}
      </span>
      <button
        type="button"
        onClick={onAdd}
        aria-label={`Adicionar mais um ${name}`}
        className="grid size-10 cursor-pointer place-items-center rounded-full transition-colors hover:bg-primary hover:text-primary-foreground"
      >
        <Plus className="size-4" />
      </button>
    </div>
  );
}
