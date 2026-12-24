"use client";

import { CalendarCheck } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { useStore } from "@/store/StoreProvider";

export function Contact() {
  const { openDrawer } = useStore();
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative scroll-mt-4 overflow-hidden bg-gradient-to-b from-obsidian to-slate px-6 pb-12 pt-28 md:pt-40">
      <div aria-hidden className="absolute left-1/2 top-0 h-[480px] w-[900px] -translate-x-1/2 bg-obsidian-glow" />
      <Reveal className="relative mx-auto max-w-3xl text-center">
        <p className="eyebrow mb-6">Private Atelier · Paris</p>
        <h2 id="contact-title" className="font-display text-4xl leading-[1.05] text-silk md:text-7xl">
          Your piece begins <span className="text-gold-gradient italic">with a conversation.</span>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-silk/60 md:text-lg">
          Book a private consultation with our designers — in the atelier or by video.
        </p>
        <button
          type="button"
          onClick={() => openDrawer("booking")}
          className="mt-10 inline-flex items-center gap-3 rounded-full bg-gold-sheen px-9 py-5 text-xs font-semibold uppercase tracking-[0.2em] text-obsidian shadow-gold transition hover:brightness-110"
        >
          <CalendarCheck size={16} aria-hidden /> Request a consultation
        </button>
      </Reveal>

      <footer className="relative mx-auto mt-28 flex max-w-6xl flex-col items-center justify-between gap-6 border-t border-white/10 pt-8 text-xs text-silk/40 md:flex-row">
        <span className="font-display text-base tracking-[0.3em] text-silk">AURELIA</span>
        <address className="not-italic">12 Rue du Faubourg Saint-Honoré, Paris</address>
        <span>© 2026 Aurelia Atelier</span>
      </footer>
    </section>
  );
}
