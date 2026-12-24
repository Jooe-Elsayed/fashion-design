"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Sparkles } from "lucide-react";
import { useEffect, useRef, type PointerEvent } from "react";
import { heroCards } from "@/data/looks";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { FabricBackground } from "@/components/three/FabricBackground";
import { FloatingCard } from "./FloatingCard";

const EASE = [0.22, 1, 0.36, 1] as const;
const headline = [
  ["Where", "couture"],
  ["defies", "gravity."],
];

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  // Heavy, floaty spring so cards trail the cursor like objects in zero-g.
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const spring = { stiffness: 55, damping: 16, mass: 1.4 };
  const pointerX = useSpring(rawX, spring);
  const pointerY = useSpring(rawY, spring);

  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    if (reduced || e.pointerType === "touch") return;
    rawX.set((e.clientX / window.innerWidth) * 2 - 1);
    rawY.set((e.clientY / window.innerHeight) * 2 - 1);
  };

  const onPointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  // GSAP ScrollTrigger: each layer drifts upward at its own speed.
  useEffect(() => {
    if (reduced || !root.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const scrub = {
        trigger: root.current,
        start: "top top",
        end: "bottom top",
        scrub: 0.8,
      };
      gsap.utils.toArray<HTMLElement>("[data-scroll-speed]").forEach((el) => {
        gsap.to(el, {
          y: -Number(el.dataset.scrollSpeed) * 420,
          ease: "none",
          scrollTrigger: scrub,
        });
      });
      gsap.to("[data-hero-content]", {
        y: -90,
        opacity: 0.15,
        ease: "none",
        scrollTrigger: scrub,
      });
    }, root);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      ref={root}
      id="hero"
      aria-labelledby="hero-title"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="grain relative isolate flex min-h-[100svh] items-center justify-center overflow-hidden bg-obsidian"
    >
      {/* Layer 0 — 3D silk (lazy) */}
      <FabricBackground className="absolute inset-0 -z-20" />

      {/* Layer 1 — vignette + gold glow for legibility */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-obsidian-glow" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,transparent_30%,#0A0A0A_88%)]"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-obsidian to-transparent"
      />

      {/* Layer 2 — floating lookbook cards */}
      {heroCards.map((card) => (
        <FloatingCard
          key={card.look.id}
          config={card}
          pointerX={pointerX}
          pointerY={pointerY}
        />
      ))}

      {/* Layer 3 — editorial copy */}
      <div
        data-hero-content
        className="relative z-20 mx-auto flex max-w-4xl flex-col items-center px-6 pb-24 pt-32 text-center"
      >
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: EASE }}
          className="eyebrow mb-8 inline-flex items-center gap-3"
        >
          <Sparkles aria-hidden size={14} />
          Haute Couture · Spring/Summer 2027
        </motion.p>

        <h1
          id="hero-title"
          className="font-display text-[clamp(2.9rem,9.5vw,8rem)] font-medium leading-[0.95] tracking-tight text-silk"
        >
          {headline.map((line, li) => (
            <span key={li} className="block">
              {line.map((word, wi) => {
                const i = li * 2 + wi;
                const accent = word === "gravity.";
                return (
                  <span key={word} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
                    <motion.span
                      initial={{ y: "110%", rotate: 4 }}
                      animate={{ y: "0%", rotate: 0 }}
                      transition={{ duration: 1.2, delay: 0.45 + i * 0.12, ease: EASE }}
                      className={
                        accent
                          ? "text-gold-gradient inline-block animate-sheen pr-[0.15em] italic"
                          : "inline-block pr-[0.2em]"
                      }
                    >
                      {word}
                    </motion.span>
                  </span>
                );
              })}
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.05, ease: EASE }}
          className="mt-8 max-w-xl text-balance text-sm leading-relaxed text-silk/70 md:text-base"
        >
          An atelier suspended between art and engineering. Explore the runway, sculpt your own
          silhouette in three dimensions, and commission a piece made only for you.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.25, ease: EASE }}
          className="mt-12 flex flex-col items-center gap-4 sm:flex-row"
        >
          <MagneticButton href="#collection" icon={<ArrowRight size={16} />}>
            Explore Collection
          </MagneticButton>
          <MagneticButton href="#bespoke" variant="ghost">
            Request Bespoke Design
          </MagneticButton>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#collection"
        aria-label="Scroll to collection"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-3"
      >
        <span className="eyebrow !text-[0.6rem] !text-silk/50">Scroll</span>
        <span aria-hidden className="relative block h-12 w-px overflow-hidden bg-white/10">
          <span className="absolute inset-0 animate-scroll-cue bg-gold" />
        </span>
      </motion.a>
    </section>
  );
}
