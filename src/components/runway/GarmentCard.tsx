"use client";

import Image from "next/image";
import { Plus } from "lucide-react";
import { useState, type PointerEvent } from "react";
import { formatPrice } from "@/components/ui/Reveal";
import { useStore } from "@/store/StoreProvider";
import type { Look } from "@/types";

/**
 * Hover = "fluid lens": the base photo softens while a magnified, sharp circle
 * follows the pointer. A woven texture fades in to reveal the fabric.
 */
export function GarmentCard({ look }: { look: Look }) {
  const { addItem } = useStore();
  const [hovered, setHovered] = useState(false);
  const [pos, setPos] = useState({ x: 50, y: 50 });

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setPos({
      x: ((e.clientX - r.left) / r.width) * 100,
      y: ((e.clientY - r.top) / r.height) * 100,
    });
  };

  return (
    <article className="group w-[72vw] shrink-0 select-none sm:w-[320px]">
      <div
        onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onPointerMove={onMove}
        className="glass relative aspect-[3/4] overflow-hidden rounded-[1.4rem] p-1.5"
      >
        <div className="relative h-full w-full overflow-hidden rounded-[1.1rem]">
          <Image
            src={look.image}
            alt={look.alt}
            fill
            draggable={false}
            sizes="(min-width: 640px) 320px, 72vw"
            className="object-cover transition duration-700 ease-out group-hover:scale-105 group-hover:blur-[3px] group-hover:brightness-75"
          />

          {/* Magnifying lens (image only requested once hovered) */}
          {hovered && (
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage: `url(${look.image})`,
                backgroundSize: "260%",
                backgroundPosition: `${pos.x}% ${pos.y}%`,
                maskImage: `radial-gradient(circle 90px at ${pos.x}% ${pos.y}%, #000 62%, transparent 100%)`,
                WebkitMaskImage: `radial-gradient(circle 90px at ${pos.x}% ${pos.y}%, #000 62%, transparent 100%)`,
              }}
            />
          )}

          {/* Fabric weave texture reveal */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-0 mix-blend-overlay transition-opacity duration-700 group-hover:opacity-60"
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg, rgba(255,255,255,.18) 0 1px, transparent 1px 4px), repeating-linear-gradient(-45deg, rgba(0,0,0,.35) 0 1px, transparent 1px 4px)",
            }}
          />

          <div className="absolute inset-x-0 top-0 flex justify-between p-4">
            <span className="eyebrow rounded-full bg-obsidian/60 px-3 py-1 backdrop-blur">
              {look.season} {look.year}
            </span>
            <span className="rounded-full bg-obsidian/60 px-3 py-1 text-[0.65rem] uppercase tracking-widest text-silk/80 backdrop-blur">
              {look.gender}
            </span>
          </div>

          <div className="absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-obsidian via-obsidian/70 to-transparent p-5 pt-16 transition-transform duration-500 group-hover:translate-y-0">
            <p className="text-[0.65rem] uppercase tracking-[0.2em] text-gold">
              {look.fabric} · {look.silhouette}
            </p>
            <h3 className="mt-1 font-display text-2xl italic text-silk">{look.name}</h3>
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between px-1">
        <span className="font-display text-xl text-silk">{formatPrice(look.price)}</span>
        <button
          type="button"
          onClick={() =>
            addItem({
              id: look.id,
              name: look.name,
              detail: `${look.fabric} · ${look.silhouette}`,
              price: look.price,
              image: look.image,
            })
          }
          aria-label={`Add ${look.name} to bag`}
          className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-[0.65rem] uppercase tracking-[0.2em] text-silk transition hover:border-gold hover:text-gold"
        >
          <Plus size={14} aria-hidden /> Add to bag
        </button>
      </div>
    </article>
  );
}
