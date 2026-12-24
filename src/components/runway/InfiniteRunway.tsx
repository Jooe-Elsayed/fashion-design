"use client";

import gsap from "gsap";
import { useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, type PointerEvent } from "react";
import type { Look } from "@/types";
import { GarmentCard } from "./GarmentCard";

const SPEED = 38; // px / second of idle drift
const STEP = 360; // px moved by arrow buttons

/**
 * Infinite horizontal runway. The list is repeated; position wraps seamlessly.
 * Drifts on its own, pauses on hover/focus, and can be dragged or stepped.
 */
export function InfiniteRunway({ looks }: { looks: Look[] }) {
  const track = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0 });
  const paused = useRef(false);
  const drag = useRef<{ startX: number; startPos: number } | null>(null);
  const reduced = useReducedMotion();

  const copies = Math.max(2, Math.ceil(10 / Math.max(looks.length, 1)));

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const tick = (_: number, dt: number) => {
      const loop = el.scrollWidth / copies;
      if (!loop) return;
      if (!reduced && !paused.current && !drag.current) pos.current.x -= (SPEED * dt) / 1000;
      if (pos.current.x <= -loop) pos.current.x += loop;
      if (pos.current.x > 0) pos.current.x -= loop;
      el.style.transform = `translate3d(${pos.current.x}px,0,0)`;
    };
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, [copies, reduced, looks]);

  const step = (dir: 1 | -1) =>
    gsap.to(pos.current, { x: pos.current.x - dir * STEP, duration: 0.9, ease: "power3.out", overwrite: true });

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    gsap.killTweensOf(pos.current);
    drag.current = { startX: e.clientX, startPos: pos.current.x };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (drag.current) pos.current.x = drag.current.startPos + (e.clientX - drag.current.startX);
  };
  const onUp = () => {
    drag.current = null;
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Runway collection"
      className="relative"
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
      onFocusCapture={() => (paused.current = true)}
      onBlurCapture={() => (paused.current = false)}
    >
      <div
        className="cursor-grab touch-pan-y overflow-hidden py-4 active:cursor-grabbing"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      >
        <div ref={track} className="flex w-max gap-6 will-change-transform">
          {Array.from({ length: copies }).flatMap((_, c) =>
            looks.map((look) => (
              <div key={`${c}-${look.id}`} aria-hidden={c > 0} inert={c > 0}>
                <GarmentCard look={look} />
              </div>
            )),
          )}
        </div>
      </div>

      {/* Edge fades */}
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-obsidian to-transparent md:w-40" />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-obsidian to-transparent md:w-40" />

      <div className="mt-6 flex justify-center gap-3">
        {([-1, 1] as const).map((dir) => (
          <button
            key={dir}
            type="button"
            onClick={() => step(dir)}
            aria-label={dir === 1 ? "Next looks" : "Previous looks"}
            className="glass grid size-12 place-items-center rounded-full text-silk transition hover:border-gold hover:text-gold"
          >
            {dir === 1 ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>
        ))}
      </div>
    </div>
  );
}
