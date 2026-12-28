"use client";

import { useLayoutEffect, useState, type CSSProperties, type RefObject } from "react";

export type IndicatorBox = { left: number; top: number; width: number; height: number };

// Mide el enlace activo dentro del contenedor para ubicar la pastilla que se desliza.
// Se vuelve a medir si cambia el tamaño, porque el contenedor puede cambiar de ancho.
export function useSlidingIndicator(
  containerRef: RefObject<HTMLElement | null>,
  activeIndex: number,
): IndicatorBox | null {
  const [box, setBox] = useState<IndicatorBox | null>(null);

  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const measure = () => {
      const item = container.querySelectorAll<HTMLElement>("a")[activeIndex];
      if (!item) return;
      setBox({
        left: item.offsetLeft,
        top: item.offsetTop,
        width: item.offsetWidth,
        height: item.offsetHeight,
      });
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    return () => observer.disconnect();
  }, [containerRef, activeIndex]);

  return box;
}

// Estilo de la pastilla: invisible mientras no haya un enlace activo medido.
export function indicatorStyle(box: IndicatorBox | null, visible: boolean): CSSProperties {
  if (!box || !visible) return { opacity: 0 };
  return { opacity: 1, left: box.left, top: box.top, width: box.width, height: box.height };
}
