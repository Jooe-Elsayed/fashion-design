"use client";

import { Check } from "lucide-react";
import { useMemo, useState, type FormEvent } from "react";
import { Drawer } from "@/components/ui/Drawer";
import { cn } from "@/lib/utils";
import { useStore } from "@/store/StoreProvider";

const TIMES = ["10:00", "11:30", "13:00", "14:30", "16:00", "17:30"];
const TYPES = ["Bespoke design consultation", "Fitting & measurements", "Private viewing"];

const inputCls =
  "w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-silk placeholder:text-silk/30 focus:border-gold focus:outline-none";

export function BookingDrawer() {
  const { drawer, closeDrawer } = useStore();
  return (
    <Drawer open={drawer === "booking"} onClose={closeDrawer} title="Book a consultation">
      <BookingForm onClose={closeDrawer} />
    </Drawer>
  );
}

function BookingForm({ onClose }: { onClose: () => void }) {
  const days = useMemo(() => {
    const out: Date[] = [];
    const d = new Date();
    while (out.length < 8) {
      d.setDate(d.getDate() + 1);
      if (d.getDay() !== 0) out.push(new Date(d)); // atelier closed on Sundays
    }
    return out;
  }, []);

  const [day, setDay] = useState(0);
  const [time, setTime] = useState(TIMES[1]);
  const [done, setDone] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setDone(true);
  };

  const close = onClose;

  return (
    <>
      {done ? (
        <div className="flex h-full flex-col items-center justify-center gap-4 p-10 text-center">
          <span className="grid size-16 place-items-center rounded-full bg-gold text-obsidian shadow-gold">
            <Check size={28} aria-hidden />
          </span>
          <h3 className="font-display text-3xl italic text-silk">Request received</h3>
          <p role="status" className="text-sm text-silk/60">
            {days[day].toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })} at {time}.
            A confirmation will be sent to your email within the hour.
          </p>
          <button type="button" onClick={close} className="mt-4 rounded-full border border-gold px-6 py-3 text-xs uppercase tracking-[0.2em] text-gold hover:bg-gold hover:text-obsidian">
            Close
          </button>
        </div>
      ) : (
        <form onSubmit={submit} className="space-y-7 p-6">
          <fieldset>
            <legend className="eyebrow mb-3">Date</legend>
            <div className="grid grid-cols-4 gap-2">
              {days.map((d, i) => (
                <button
                  key={d.toISOString()}
                  type="button"
                  aria-pressed={day === i}
                  onClick={() => setDay(i)}
                  className={cn(
                    "rounded-xl border py-3 text-center transition",
                    day === i ? "border-gold bg-gold text-obsidian" : "border-white/10 text-silk hover:border-gold/60",
                  )}
                >
                  <span className="block text-[0.6rem] uppercase tracking-widest opacity-70">
                    {d.toLocaleDateString("en-US", { weekday: "short" })}
                  </span>
                  <span className="font-display text-xl">{d.getDate()}</span>
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="eyebrow mb-3">Time</legend>
            <div className="grid grid-cols-3 gap-2">
              {TIMES.map((t) => (
                <button
                  key={t}
                  type="button"
                  aria-pressed={time === t}
                  onClick={() => setTime(t)}
                  className={cn(
                    "rounded-xl border py-3 text-sm transition",
                    time === t ? "border-gold bg-gold/15 text-gold" : "border-white/10 text-silk/80 hover:border-gold/60",
                  )}
                >
                  {t}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="space-y-4">
            <label className="block">
              <span className="eyebrow mb-2 block !text-silk/50">Type</span>
              <select name="type" className={inputCls} defaultValue={TYPES[0]}>
                {TYPES.map((t) => (
                  <option key={t} className="bg-slate">{t}</option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="eyebrow mb-2 block !text-silk/50">Full name</span>
              <input required name="name" autoComplete="name" className={inputCls} placeholder="Your name" />
            </label>
            <label className="block">
              <span className="eyebrow mb-2 block !text-silk/50">Email</span>
              <input required type="email" name="email" autoComplete="email" className={inputCls} placeholder="you@example.com" />
            </label>
            <label className="block">
              <span className="eyebrow mb-2 block !text-silk/50">Notes (optional)</span>
              <textarea name="notes" rows={3} className={inputCls} placeholder="Occasion, inspiration, deadline…" />
            </label>
          </div>

          <button type="submit" className="w-full rounded-full bg-gold-sheen py-4 text-xs font-semibold uppercase tracking-[0.2em] text-obsidian shadow-gold transition hover:brightness-110">
            Request appointment
          </button>
        </form>
      )}
    </>
  );
}
