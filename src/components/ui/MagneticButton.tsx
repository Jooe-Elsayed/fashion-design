"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { useMagnetic } from "@/hooks/useMagnetic";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  href: string;
  children: ReactNode;
  variant?: "solid" | "ghost";
  icon?: ReactNode;
  className?: string;
}

const variants = {
  solid:
    "bg-gold-sheen bg-[length:200%_100%] text-obsidian shadow-gold hover:animate-sheen",
  ghost: "glass text-silk hover:border-gold/60 hover:text-gold",
} as const;

export function MagneticButton({
  href,
  children,
  variant = "solid",
  icon,
  className,
}: MagneticButtonProps) {
  const { ref, x, y, onPointerMove, onPointerLeave } = useMagnetic<HTMLAnchorElement>();

  return (
    <motion.a
      ref={ref}
      href={href}
      style={{ x, y }}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      whileTap={{ scale: 0.96 }}
      className={cn(
        "group relative inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-8 py-4",
        "text-xs font-semibold uppercase tracking-[0.2em] transition-colors duration-300",
        variants[variant],
        className,
      )}
    >
      <span>{children}</span>
      {icon && (
        <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
          {icon}
        </span>
      )}
    </motion.a>
  );
}
