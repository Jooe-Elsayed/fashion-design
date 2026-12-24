"use client";

import dynamic from "next/dynamic";
import { useReducedMotion } from "framer-motion";
import { useState } from "react";
import { cn } from "@/lib/utils";

// Three.js is only fetched in the browser, after first paint.
const FabricCanvas = dynamic(() => import("./FabricCanvas"), { ssr: false });

export function FabricBackground({ className }: { className?: string }) {
  const reduced = useReducedMotion() ?? false;
  const [ready, setReady] = useState(false);

  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none transition-opacity duration-[1800ms] ease-out",
        ready ? "opacity-100" : "opacity-0",
        className,
      )}
    >
      <FabricCanvas reducedMotion={reduced} onReady={() => setReady(true)} />
    </div>
  );
}
