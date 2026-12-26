import { type PointerEvent, type ReactNode, useRef, useState } from "react";

interface MagneticButtonProps {
  children: ReactNode;
  maxX?: number;
  maxY?: number;
  className?: string;
}

/**
 * Efeito "Botão ímã": quando a seta do mouse chega perto, o botão desliza
 * suavemente um pouco na direção dela e volta ao lugar quando o mouse sai.
 * Respeita quem prefere menos movimento e não ativa em telas de toque (celular).
 */
export function MagneticButton({
  children,
  maxX = 10,
  maxY = 8,
  className = "",
}: MagneticButtonProps) {
  const zoneRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [active, setActive] = useState(false);

  const canAnimate = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return false;
    if (typeof window === "undefined") return false;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return false;
    return true;
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!canAnimate(e) || !zoneRef.current) return;

    const rect = zoneRef.current.getBoundingClientRect();
    const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);

    const clampedX = Math.max(-1, Math.min(1, relX));
    const clampedY = Math.max(-1, Math.min(1, relY));

    setActive(true);
    setOffset({
      x: Math.round(clampedX * maxX * 10) / 10,
      y: Math.round(clampedY * maxY * 10) / 10,
    });
  };

  const reset = () => {
    if (!active && offset.x === 0 && offset.y === 0) return;
    setActive(false);
    setOffset({ x: 0, y: 0 });
  };

  return (
    <div
      ref={zoneRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
      onPointerCancel={reset}
      className={`inline-flex p-5 -m-5 ${className}`}
    >
      <div
        className="inline-flex motion-reduce:transform-none"
        style={{
          transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
          transition: active
            ? "transform 120ms cubic-bezier(0.22, 1, 0.36, 1)"
            : "transform 320ms cubic-bezier(0.22, 1, 0.36, 1)",
          willChange: active ? "transform" : "auto",
        }}
      >
        {children}
      </div>
    </div>
  );
}
