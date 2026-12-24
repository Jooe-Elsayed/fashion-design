"use client";

import { useInView } from "framer-motion";
import dynamic from "next/dynamic";
import { CalendarCheck, Ruler, ShoppingBag } from "lucide-react";
import { useRef, useState } from "react";
import { Reveal, SectionHeading, formatPrice } from "@/components/ui/Reveal";
import {
  colorways,
  defaultMeasurements,
  fabrics,
  quote,
  recommendSize,
  silhouetteOptions,
  type FabricId,
  type Measurements,
  type SilhouetteId,
} from "@/data/studio";
import { cn } from "@/lib/utils";
import { useStore } from "@/store/StoreProvider";

// Heavy 3D code is split out and only requested once the section is near the viewport.
const GarmentViewer = dynamic(() => import("@/components/three/GarmentViewer"), {
  ssr: false,
  loading: () => <div className="grid h-full place-items-center text-xs uppercase tracking-luxe text-silk/40">Loading atelier…</div>,
});

const sliders: { key: keyof Measurements; label: string; min: number; max: number; unit: string }[] = [
  { key: "height", label: "Height", min: 150, max: 200, unit: "cm" },
  { key: "bust", label: "Bust / Chest", min: 76, max: 120, unit: "cm" },
  { key: "waist", label: "Waist", min: 58, max: 110, unit: "cm" },
  { key: "hips", label: "Hips", min: 82, max: 124, unit: "cm" },
];

function OptionButton({ active, onClick, title, note }: { active: boolean; onClick: () => void; title: string; note?: string }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "rounded-2xl border px-4 py-3 text-left transition-all duration-300",
        active ? "border-gold bg-gold/10 shadow-gold" : "border-white/10 hover:border-gold/50",
      )}
    >
      <span className={cn("block text-sm", active ? "text-gold" : "text-silk")}>{title}</span>
      {note && <span className="mt-0.5 block text-[0.7rem] text-silk/50">{note}</span>}
    </button>
  );
}

export function BespokeStudio() {
  const { addItem, openDrawer } = useStore();
  const stage = useRef<HTMLDivElement>(null);
  const visible = useInView(stage, { margin: "300px" });
  const near = useInView(stage, { margin: "600px", once: true });

  const [fabricId, setFabricId] = useState<FabricId>("silk");
  const [colorId, setColorId] = useState("champagne");
  const [silId, setSilId] = useState<SilhouetteId>("aline");
  const [m, setM] = useState<Measurements>(defaultMeasurements);

  const fabric = fabrics.find((f) => f.id === fabricId)!;
  const color = colorways.find((c) => c.id === colorId)!;
  const sil = silhouetteOptions.find((s) => s.id === silId)!;
  const { price, weeks } = quote(sil, fabric);
  const size = recommendSize(m);

  const addToBag = () =>
    addItem({
      id: `bespoke-${silId}-${fabricId}-${colorId}-${m.height}-${m.bust}-${m.waist}-${m.hips}`,
      name: `Bespoke ${sil.label}`,
      detail: `${fabric.label} · ${color.label} · Size ${size} · ${weeks} wks`,
      price,
      swatch: color.hex,
    });

  return (
    <section id="bespoke" aria-labelledby="bespoke-title" className="relative scroll-mt-4 overflow-hidden bg-gradient-to-b from-obsidian via-slate to-obsidian py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-6">
        <div id="bespoke-title">
          <SectionHeading
            eyebrow="Bespoke Studio"
            title="Design it in"
            accent="three dimensions"
            description="Choose the fabric, colour and silhouette, then enter your measurements — the garment reshapes in real time."
          />
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-[1.1fr_1fr]">
          {/* 3D stage */}
          <Reveal>
            <div ref={stage} className="glass relative aspect-[4/5] overflow-hidden rounded-[2rem] lg:sticky lg:top-8">
              <div aria-hidden className="absolute inset-0 bg-obsidian-glow" />
              {near && (
                <GarmentViewer
                  active={visible}
                  silhouette={silId}
                  fabric={fabricId}
                  color={color.hex}
                  measurements={m}
                />
              )}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-obsidian/90 to-transparent p-6">
                <div>
                  <p className="eyebrow">Your piece</p>
                  <p className="font-display text-2xl italic text-silk">
                    {sil.label} · {color.label}
                  </p>
                </div>
                <p className="text-[0.65rem] uppercase tracking-widest text-silk/50">Drag to rotate</p>
              </div>
            </div>
          </Reveal>

          {/* Controls */}
          <Reveal delay={0.1} className="space-y-8">
            <fieldset>
              <legend className="eyebrow mb-4">Silhouette</legend>
              <div className="grid grid-cols-2 gap-3">
                {silhouetteOptions.map((s) => (
                  <OptionButton key={s.id} active={s.id === silId} onClick={() => setSilId(s.id)} title={s.label} note={s.note} />
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="eyebrow mb-4">Fabric</legend>
              <div className="grid grid-cols-2 gap-3">
                {fabrics.map((f) => (
                  <OptionButton key={f.id} active={f.id === fabricId} onClick={() => setFabricId(f.id)} title={f.label} note={f.note} />
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="eyebrow mb-4">
                Colourway · <span className="text-silk">{color.label}</span>
              </legend>
              <div className="flex flex-wrap gap-3">
                {colorways.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    aria-label={c.label}
                    aria-pressed={c.id === colorId}
                    onClick={() => setColorId(c.id)}
                    style={{ backgroundColor: c.hex }}
                    className={cn(
                      "size-11 rounded-full border-2 transition-all duration-300 hover:scale-110",
                      c.id === colorId ? "scale-110 border-gold shadow-gold" : "border-white/20",
                    )}
                  />
                ))}
              </div>
            </fieldset>

            {/* Measurement calculator */}
            <fieldset className="glass rounded-3xl p-6">
              <legend className="eyebrow flex items-center gap-2 px-2">
                <Ruler size={14} aria-hidden /> Live measurements
              </legend>
              <div className="mt-2 space-y-5">
                {sliders.map((s) => (
                  <label key={s.key} className="block">
                    <span className="flex justify-between text-xs uppercase tracking-widest text-silk/60">
                      {s.label}
                      <output className="text-gold">
                        {m[s.key]} {s.unit}
                      </output>
                    </span>
                    <input
                      type="range"
                      min={s.min}
                      max={s.max}
                      value={m[s.key]}
                      onChange={(e) => setM((prev) => ({ ...prev, [s.key]: Number(e.target.value) }))}
                      className="mt-2 w-full accent-[#D4AF37]"
                    />
                  </label>
                ))}
              </div>
              <dl className="mt-6 grid grid-cols-3 gap-3 border-t border-white/10 pt-5 text-center">
                {[
                  ["House size", size],
                  ["Lead time", `${weeks} weeks`],
                  ["Estimate", formatPrice(price)],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-[0.6rem] uppercase tracking-[0.2em] text-silk/50">{k}</dt>
                    <dd className="mt-1 font-display text-xl text-silk">{v}</dd>
                  </div>
                ))}
              </dl>
            </fieldset>

            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={addToBag}
                className="inline-flex flex-1 items-center justify-center gap-3 rounded-full bg-gold-sheen px-6 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-obsidian shadow-gold transition hover:brightness-110"
              >
                <ShoppingBag size={16} aria-hidden /> Commission · {formatPrice(price)}
              </button>
              <button
                type="button"
                onClick={() => openDrawer("booking")}
                className="glass inline-flex flex-1 items-center justify-center gap-3 rounded-full px-6 py-4 text-xs uppercase tracking-[0.2em] text-silk transition hover:border-gold hover:text-gold"
              >
                <CalendarCheck size={16} aria-hidden /> Book a fitting
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
