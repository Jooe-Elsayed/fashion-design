"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useState } from "react";
import { useStore } from "@/store/StoreProvider";

const links = [
  { href: "#collection", label: "Runway" },
  { href: "#bespoke", label: "Bespoke" },
  { href: "#lookbook", label: "Lookbook" },
  { href: "#contact", label: "Atelier" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { count, openDrawer } = useStore();

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-8">
      <motion.nav
        aria-label="Primary"
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="glass mx-auto flex max-w-6xl items-center justify-between rounded-full px-6 py-3"
      >
        <a href="#main" className="font-display text-lg tracking-[0.3em] text-silk">
          AURELIA
        </a>

        <ul className="hidden items-center gap-10 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-[0.7rem] uppercase tracking-[0.22em] text-silk/70 transition-colors hover:text-gold"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => openDrawer("bag")}
            aria-label={`Open shopping bag, ${count} item${count === 1 ? "" : "s"}`}
            className="relative grid size-10 place-items-center rounded-full text-silk transition hover:text-gold"
          >
            <ShoppingBag size={19} />
            {count > 0 && (
              <motion.span
                key={count}
                initial={{ scale: 0.4 }}
                animate={{ scale: 1 }}
                className="absolute right-0.5 top-0.5 grid size-4 place-items-center rounded-full bg-gold text-[0.6rem] font-bold text-obsidian"
              >
                {count}
              </motion.span>
            )}
          </button>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="grid size-10 place-items-center rounded-full text-silk md:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="glass mx-auto mt-2 max-w-6xl space-y-1 rounded-3xl p-4 md:hidden"
          >
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-4 py-3 font-display text-xl text-silk hover:text-gold"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}
