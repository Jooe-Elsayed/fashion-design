"use client";

import { useMemo, useState } from "react";
import { fabricTypes, genders, looks, seasons, silhouettes } from "@/data/looks";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import type { FabricType, Gender, Season, Silhouette } from "@/types";
import { FilterGroup } from "./FilterGroup";
import { InfiniteRunway } from "./InfiniteRunway";

type Opt<T> = T | "All";

export function RunwayGallery() {
  const [season, setSeason] = useState<Opt<Season>>("All");
  const [fabric, setFabric] = useState<Opt<FabricType>>("All");
  const [silhouette, setSilhouette] = useState<Opt<Silhouette>>("All");
  const [gender, setGender] = useState<Opt<Gender>>("All");

  const filtered = useMemo(
    () =>
      looks.filter(
        (l) =>
          (season === "All" || l.season === season) &&
          (fabric === "All" || l.fabricType === fabric) &&
          (silhouette === "All" || l.silhouette === silhouette) &&
          (gender === "All" || l.gender === gender || l.gender === "Unisex"),
      ),
    [season, fabric, silhouette, gender],
  );

  const reset = () => {
    setSeason("All");
    setFabric("All");
    setSilhouette("All");
    setGender("All");
  };

  return (
    <section id="collection" aria-labelledby="collection-title" className="relative scroll-mt-4 bg-obsidian py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-6">
        <div id="collection-title">
          <SectionHeading
            eyebrow="The Runway · 2026—27"
            title="Garments that"
            accent="refuse the ground"
            description="Drag, glide or step through the collection. Filter by season, fabric, silhouette and wearer."
          />
        </div>

        <Reveal delay={0.1} className="glass mt-14 grid gap-8 rounded-3xl p-6 md:grid-cols-2 lg:grid-cols-4">
          <FilterGroup label="Season" options={seasons} value={season} onChange={setSeason} />
          <FilterGroup label="Fabric" options={fabricTypes} value={fabric} onChange={setFabric} />
          <FilterGroup label="Silhouette" options={silhouettes} value={silhouette} onChange={setSilhouette} />
          <FilterGroup label="Gender" options={genders} value={gender} onChange={setGender} />
        </Reveal>

        <p role="status" aria-live="polite" className="mt-6 text-sm text-silk/50">
          Showing {filtered.length} of {looks.length} looks
        </p>
      </div>

      <div className="mt-8">
        {filtered.length ? (
          <InfiniteRunway key={filtered.map((l) => l.id).join()} looks={filtered} />
        ) : (
          <div className="mx-auto max-w-md py-24 text-center">
            <p className="font-display text-3xl italic text-silk">No look matches.</p>
            <button
              type="button"
              onClick={reset}
              className="mt-6 rounded-full border border-gold px-6 py-3 text-xs uppercase tracking-[0.2em] text-gold transition hover:bg-gold hover:text-obsidian"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
