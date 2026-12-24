"use client";

import { useRef, type PointerEvent } from "react";
import { useMotionValue, useReducedMotion, useSpring } from "framer-motion";

interface MagneticOptions {
  /** Fraction of pointer offset applied to the element. */
  strength?: number;
}

/**
 * Magnetic hover physics: the element is pulled toward the pointer on a spring
 * and released with a soft overshoot. Returns motion values + handlers.
 */
export function useMagnetic<T extends HTMLElement>({ strength = 0.35 }: MagneticOptions = {}) {
  const ref = useRef<T>(null);
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const config = { stiffness: 220, damping: 14, mass: 0.6 };
  const sx = useSpring(x, config);
  const sy = useSpring(y, config);

  const onPointerMove = (e: PointerEvent<T>) => {
    if (reduced || e.pointerType === "touch" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const onPointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  return { ref, x: sx, y: sy, onPointerMove, onPointerLeave };
}
