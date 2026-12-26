import { type CSSProperties, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

interface IndicatorMetrics {
  left: number;
  right: number;
  ready: boolean;
  direction: "left" | "right" | "none";
}

const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * Calcula a posição do fundo deslizante ("Aba deslizante"):
 * a borda da frente vai primeiro (mais rápida) e a de trás corre atrás com leve atraso,
 * criando um movimento curto, fluido e elástico.
 */
export function useSlidingIndicator(activeIndex: number) {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);
  const prevIndexRef = useRef(activeIndex);
  const [metrics, setMetrics] = useState<IndicatorMetrics>({
    left: 0,
    right: 0,
    ready: false,
    direction: "none",
  });

  const measure = useCallback(
    (animateDirection: "left" | "right" | "none") => {
      const container = containerRef.current;
      const item = itemRefs.current[activeIndex];
      if (!container || !item) return;

      const left = item.offsetLeft;
      const right = Math.max(0, container.scrollWidth - (item.offsetLeft + item.offsetWidth));

      setMetrics((prev) => ({
        left,
        right,
        ready: true,
        direction: prev.ready ? animateDirection : "none",
      }));
    },
    [activeIndex],
  );

  useIsomorphicLayoutEffect(() => {
    const prev = prevIndexRef.current;
    const dir = activeIndex > prev ? "right" : activeIndex < prev ? "left" : "none";
    prevIndexRef.current = activeIndex;
    measure(dir);
  }, [activeIndex, measure]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || typeof ResizeObserver === "undefined") return;

    const ro = new ResizeObserver(() => measure("none"));
    ro.observe(container);
    return () => ro.disconnect();
  }, [measure]);

  const setItemRef = useCallback(
    (index: number) => (el: HTMLElement | null) => {
      itemRefs.current[index] = el;
    },
    [],
  );

  const reducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let transition = "none";
  if (!reducedMotion && metrics.ready && metrics.direction !== "none") {
    const ease = "cubic-bezier(0.22, 1, 0.36, 1)";
    if (metrics.direction === "right") {
      // Frente (direita) vai primeiro; trás (esquerda) corre atrás
      transition = `right 200ms ${ease} 0ms, left 340ms ${ease} 45ms`;
    } else {
      // Frente (esquerda) vai primeiro; trás (direita) corre atrás
      transition = `left 200ms ${ease} 0ms, right 340ms ${ease} 45ms`;
    }
  }

  const indicatorStyle: CSSProperties = {
    left: `${metrics.left}px`,
    right: `${metrics.right}px`,
    transition,
  };

  return {
    containerRef,
    setItemRef,
    indicatorStyle,
    ready: metrics.ready,
  };
}
