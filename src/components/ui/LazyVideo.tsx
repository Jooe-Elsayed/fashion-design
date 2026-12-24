"use client";

import { useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface LazyVideoProps {
  src: string;
  poster?: string;
  className?: string;
}

/**
 * Background video that only downloads once near the viewport and only plays
 * while visible. Muted/looping/inline so it autoplays on mobile too.
 */
export function LazyVideo({ src, poster, className }: LazyVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const near = useInView(ref, { margin: "400px", once: true });
  const playing = useInView(ref, { margin: "0px" });
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v || !near) return;
    if (playing) v.play().catch(() => undefined);
    else v.pause();
  }, [near, playing]);

  return (
    <video
      ref={ref}
      src={near ? src : undefined}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden
      onLoadedData={() => setReady(true)}
      className={cn("transition-opacity duration-1000", ready ? "opacity-100" : "opacity-0", className)}
    />
  );
}
