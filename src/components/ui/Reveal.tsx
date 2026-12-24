"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Fades/rises content into view once, with an optional stagger delay. */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 1, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  accent,
  description,
  className,
}: {
  eyebrow: string;
  title: string;
  accent: string;
  description?: string;
  className?: string;
}) {
  return (
    <Reveal className={cn("max-w-2xl", className)}>
      <p className="eyebrow mb-5">{eyebrow}</p>
      <h2 className="font-display text-4xl leading-[1.05] text-silk md:text-6xl">
        {title} <span className="text-gold-gradient italic">{accent}</span>
      </h2>
      {description && <p className="mt-6 text-silk/60 md:text-lg">{description}</p>}
    </Reveal>
  );
}

export const formatPrice = (n: number): string =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);
