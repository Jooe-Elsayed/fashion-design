"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";
import Image from "next/image";
import type { HeroCardConfig } from "@/types";
import { cn } from "@/lib/utils";

interface FloatingCardProps {
  config: HeroCardConfig;
  /** Spring-smoothed pointer position in the range [-1, 1]. */
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
}

/**
 * Three stacked layers so transforms never fight:
 *  1. outer  — GSAP ScrollTrigger parallax (data-scroll-speed)
 *  2. middle — Framer Motion pointer parallax + 3D tilt
 *  3. inner  — CSS keyframe levitation
 */
export function FloatingCard({ config, pointerX, pointerY }: FloatingCardProps) {
  const { look, className, depth, rotate, scrollSpeed, delay, priority } = config;

  const x = useTransform(pointerX, [-1, 1], [-depth * 46, depth * 46]);
  const y = useTransform(pointerY, [-1, 1], [-depth * 34, depth * 34]);
  const rotateY = useTransform(pointerX, [-1, 1], [-depth * 9, depth * 9]);
  const rotateX = useTransform(pointerY, [-1, 1], [depth * 9, -depth * 9]);

  return (
    <div
      data-scroll-speed={scrollSpeed}
      className={cn("absolute z-10", className)}
      style={{ perspective: 900 }}
    >
      <motion.figure
        style={{ x, y, rotateX, rotateY, transformStyle: "preserve-3d" }}
        initial={{ opacity: 0, scale: 0.85, filter: "blur(14px)" }}
        animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
        transition={{ duration: 1.4, delay: 0.5 + delay * 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="m-0"
      >
        <div
          className="animate-float"
          style={{ ["--r" as string]: `${rotate}deg`, animationDelay: `${delay}s` }}
        >
          <div className="glass group relative aspect-[3/4] overflow-hidden rounded-[1.1rem] p-1.5">
            <div className="relative h-full w-full overflow-hidden rounded-[0.8rem]">
              <Image
                src={look.image}
                alt={look.alt}
                fill
                priority={priority}
                sizes="(min-width: 1024px) 260px, (min-width: 768px) 220px, 34vw"
                className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 hidden p-3 md:block">
                <p className="eyebrow !text-[0.55rem]">
                  {look.season} {look.year}
                </p>
                <p className="font-display text-sm italic text-silk">{look.name}</p>
              </figcaption>
            </div>
          </div>
        </div>
      </motion.figure>
    </div>
  );
}
