import { useEffect, useRef, useState } from "react";

interface WeightedPriceSliderProps {
  min: number;
  max: number;
  value: number;
  onChange: (value: number) => void;
}

/**
 * Barra de filtro de preço com efeito "Balão com peso":
 * enquanto a pessoa arrasta a bolinha, o balão com o valor inclina
 * proporcionalmente à velocidade do arrasto e volta ao centro ao parar.
 * Respeita quem prefere menos movimento.
 */
export function WeightedPriceSlider({ min, max, value, onChange }: WeightedPriceSliderProps) {
  const [dragging, setDragging] = useState(false);
  const [tilt, setTilt] = useState(0);
  const lastXRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);
  const settleTimerRef = useRef<number | null>(null);

  const percent = ((value - min) / (max - min)) * 100;

  const isReducedMotion = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const clearSettleTimer = () => {
    if (settleTimerRef.current !== null) {
      window.clearTimeout(settleTimerRef.current);
      settleTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearSettleTimer();
  }, []);

  const scheduleSettle = () => {
    clearSettleTimer();
    settleTimerRef.current = window.setTimeout(() => {
      setTilt(0);
    }, 90);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLInputElement>) => {
    setDragging(true);
    lastXRef.current = e.clientX;
    lastTimeRef.current = performance.now();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLInputElement>) => {
    if (!dragging || isReducedMotion()) return;
    const now = performance.now();
    if (lastXRef.current !== null) {
      const dx = e.clientX - lastXRef.current;
      const dt = Math.max(8, now - lastTimeRef.current);
      const velocity = dx / dt; // px por ms
      // O topo do balão fica ligeiramente para trás do movimento, simulando peso
      const nextTilt = Math.max(-22, Math.min(22, -velocity * 18));
      setTilt(Math.round(nextTilt * 10) / 10);
      scheduleSettle();
    }
    lastXRef.current = e.clientX;
    lastTimeRef.current = now;
  };

  const handlePointerEnd = () => {
    setDragging(false);
    lastXRef.current = null;
    clearSettleTimer();
    setTilt(0);
  };

  return (
    <div className="flex items-center gap-3">
      <label
        htmlFor="filtro-preco"
        className="shrink-0 text-xs font-semibold uppercase tracking-wide text-muted-foreground"
      >
        Até <span className="text-foreground">R$ {value}</span>
      </label>

      <div className="relative flex h-9 w-36 items-center sm:w-44">
        {/* Balão com peso acompanhando a bolinha */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-9 z-40 -translate-x-1/2"
          style={{
            left: `calc(${percent}% + ${10 - percent * 0.2}px)`,
          }}
        >
          <div
            className="origin-bottom rounded-full bg-primary px-2.5 py-1 text-xs font-bold whitespace-nowrap text-primary-foreground shadow-md motion-reduce:transform-none motion-reduce:transition-none"
            style={{
              opacity: dragging ? 1 : 0,
              transform: dragging
                ? `translateY(0) scale(1) rotate(${tilt}deg)`
                : "translateY(6px) scale(0.85) rotate(0deg)",
              transition: dragging
                ? "opacity 140ms ease, transform 180ms cubic-bezier(0.22, 1.35, 0.36, 1)"
                : "opacity 180ms ease, transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            R$ {value}
            <span className="absolute -bottom-1 left-1/2 size-2 -translate-x-1/2 rotate-45 bg-primary" />
          </div>
        </div>

        {/* Trilha visual */}
        <div className="pointer-events-none relative h-1.5 w-full overflow-hidden rounded-full bg-secondary">
          <div
            className="h-full rounded-full bg-primary"
            style={{ width: `${percent}%` }}
          />
        </div>

        {/* Controle real (acessível por mouse, toque e teclado) */}
        <input
          id="filtro-preco"
          type="range"
          min={min}
          max={max}
          step={1}
          value={value}
          aria-label="Filtrar cardápio por valor máximo em reais"
          aria-valuetext={`Até ${value} reais`}
          onChange={(e) => onChange(Number(e.target.value))}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          onLostPointerCapture={handlePointerEnd}
          className="absolute inset-0 h-full w-full cursor-pointer appearance-none bg-transparent touch-none [&::-moz-range-thumb]:size-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-background [&::-moz-range-thumb]:bg-primary [&::-moz-range-thumb]:shadow [&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-background [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:shadow"
        />
      </div>
    </div>
  );
}
