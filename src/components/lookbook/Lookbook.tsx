"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { looks } from "@/data/looks";
import { LazyVideo } from "@/components/ui/LazyVideo";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";
import type { Look } from "@/types";

const ASPECTS = ["aspect-[3/4]", "aspect-[4/5]", "aspect-[2/3]", "aspect-[1/1]", "aspect-[3/4]", "aspect-[2/3]", "aspect-[4/5]", "aspect-[3/4]"];

// Optional: set NEXT_PUBLIC_LOOKBOOK_VIDEO=/media/film.mp4 to enable the film band.
const FILM_SRC = process.env.NEXT_PUBLIC_LOOKBOOK_VIDEO;

function Tile({ look, index }: { look: Look; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);

  return (
    <motion.figure
      initial={{ opacity: 0, y: 70, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 1, delay: (index % 3) * 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="group mb-6 break-inside-avoid"
    >
      <div ref={ref} className={cn("relative overflow-hidden rounded-2xl border border-white/10", ASPECTS[index % ASPECTS.length])}>
        <motion.div style={{ y }} className="absolute -inset-[8%]">
          <Image
            src={look.image}
            alt={look.alt}
            fill
            loading="lazy"
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105"
          />
        </motion.div>
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent opacity-80" />
        <figcaption className="absolute inset-x-0 bottom-0 p-5">
          <p className="eyebrow !text-[0.6rem]">{look.season} {look.year} · {look.fabric}</p>
          <p className="mt-1 font-display text-2xl italic text-silk">{look.name}</p>
        </figcaption>
      </div>
    </motion.figure>
  );
}

export function Lookbook() {
  return (
    <section id="lookbook" aria-labelledby="lookbook-title" className="relative scroll-mt-4 bg-obsidian py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-6">
        <div id="lookbook-title">
          <SectionHeading
            eyebrow="Lookbook · Editorial"
            title="Stories told in"
            accent="cloth & light"
            description="A season captured frame by frame — shot in our Paris atelier."
          />
        </div>

        <div className="mt-16 columns-1 gap-6 sm:columns-2 lg:columns-3">
          {looks.map((look, i) => (
            <Tile key={look.id} look={look} index={i} />
          ))}
        </div>

        {/* Film band */}
        <Reveal className="relative mt-16 overflow-hidden rounded-[2rem] border border-white/10">
          <div className="relative aspect-[16/9] min-h-[320px] w-full md:aspect-[21/9]">
            <Image
              src="/looks/veil-cape.jpg"
              alt=""
              fill
              loading="lazy"
              sizes="100vw"
              className="animate-ken-burns object-cover"
            />
            {FILM_SRC && (
              <LazyVideo src={FILM_SRC} poster="/looks/veil-cape.jpg" className="absolute inset-0 h-full w-full object-cover" />
            )}
            <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/50 to-transparent" />
            <div className="absolute inset-0 flex flex-col justify-center p-8 md:p-16">
              <p className="eyebrow mb-4">The Film</p>
              <p className="max-w-lg font-display text-3xl italic leading-tight text-silk md:text-5xl">
                “We do not dress the body. We free it.”
              </p>
              <p className="mt-5 text-xs uppercase tracking-[0.25em] text-silk/50">— Creative Director, Aurelia</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
