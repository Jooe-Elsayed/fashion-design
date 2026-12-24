"use client";

import { cn } from "@/lib/utils";

interface FilterGroupProps<T extends string> {
  label: string;
  options: readonly T[];
  value: T | "All";
  onChange: (v: T | "All") => void;
}

export function FilterGroup<T extends string>({ label, options, value, onChange }: FilterGroupProps<T>) {
  return (
    <fieldset className="min-w-0">
      <legend className="eyebrow mb-3 !text-silk/50">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {(["All", ...options] as const).map((opt) => {
          const active = value === opt;
          return (
            <button
              key={opt}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(opt as T | "All")}
              className={cn(
                "rounded-full border px-4 py-2 text-[0.7rem] uppercase tracking-[0.16em] transition-all duration-300",
                active
                  ? "border-gold bg-gold text-obsidian shadow-gold"
                  : "border-white/10 text-silk/70 hover:border-gold/60 hover:text-gold",
              )}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
