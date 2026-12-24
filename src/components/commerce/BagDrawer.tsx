"use client";

import Image from "next/image";
import { ArrowLeft, Check, Lock, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useId, useState, type FormEvent } from "react";
import { Drawer } from "@/components/ui/Drawer";
import { formatPrice } from "@/components/ui/Reveal";
import { useStore } from "@/store/StoreProvider";

type Step = "bag" | "checkout" | "done";

const inputCls =
  "w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-silk placeholder:text-silk/30 focus:border-gold focus:outline-none";

function Field({ label, children }: { label: string; children: (id: string) => React.ReactNode }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="eyebrow mb-2 block !text-silk/50">
        {label}
      </label>
      {children(id)}
    </div>
  );
}

export function BagDrawer() {
  const { drawer, closeDrawer } = useStore();
  const [step, setStep] = useState<Step>("bag");

  const close = () => {
    closeDrawer();
    // Reset after the slide-out finishes.
    setTimeout(() => setStep((s) => (s === "done" ? "bag" : s)), 400);
  };

  const title = step === "bag" ? "Shopping bag" : step === "checkout" ? "Checkout" : "Order confirmed";

  return (
    <Drawer open={drawer === "bag"} onClose={close} title={title}>
      <BagContent step={step} setStep={setStep} onClose={close} />
    </Drawer>
  );
}

function BagContent({ step, setStep, onClose }: { step: Step; setStep: (s: Step) => void; onClose: () => void }) {
  const { items, subtotal, changeQty, removeItem, clearCart } = useStore();
  const [orderNo, setOrderNo] = useState("");
  const shipping = subtotal > 0 ? 0 : 0;
  const total = subtotal + shipping;

  const place = (e: FormEvent) => {
    e.preventDefault();
    setOrderNo(`AUR-${Math.floor(100000 + Math.random() * 900000)}`);
    clearCart();
    setStep("done");
  };

  if (step === "done") {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-4 p-10 text-center">
        <span className="grid size-16 place-items-center rounded-full bg-gold text-obsidian shadow-gold">
          <Check size={28} aria-hidden />
        </span>
        <h3 className="font-display text-3xl italic text-silk">Merci.</h3>
        <p role="status" className="text-sm text-silk/60">
          Order <span className="text-gold">{orderNo}</span> is confirmed. Our atelier will contact you to schedule
          your fitting and delivery.
        </p>
        <button type="button" onClick={onClose} className="mt-4 rounded-full border border-gold px-6 py-3 text-xs uppercase tracking-[0.2em] text-gold hover:bg-gold hover:text-obsidian">
          Continue exploring
        </button>
      </div>
    );
  }

  if (!items.length) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-4 p-10 text-center">
        <ShoppingBag size={40} className="text-gold" aria-hidden />
        <p className="font-display text-2xl italic text-silk">Your bag is weightless.</p>
        <a href="#collection" onClick={onClose} className="text-xs uppercase tracking-[0.2em] text-gold underline-offset-4 hover:underline">
          Browse the runway
        </a>
      </div>
    );
  }

  const summary = (
    <dl className="space-y-2 border-t border-white/10 pt-5 text-sm">
      <div className="flex justify-between text-silk/60"><dt>Subtotal</dt><dd>{formatPrice(subtotal)}</dd></div>
      <div className="flex justify-between text-silk/60"><dt>Insured delivery</dt><dd>Complimentary</dd></div>
      <div className="flex justify-between pt-2 font-display text-2xl text-silk"><dt>Total</dt><dd>{formatPrice(total)}</dd></div>
    </dl>
  );

  if (step === "checkout") {
    return (
      <form onSubmit={place} className="space-y-5 p-6">
        <button type="button" onClick={() => setStep("bag")} className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-silk/60 hover:text-gold">
          <ArrowLeft size={14} aria-hidden /> Back to bag
        </button>
        <Field label="Email">{(id) => <input id={id} required type="email" autoComplete="email" className={inputCls} placeholder="you@example.com" />}</Field>
        <Field label="Full name">{(id) => <input id={id} required autoComplete="name" className={inputCls} />}</Field>
        <Field label="Delivery address">{(id) => <input id={id} required autoComplete="street-address" className={inputCls} />}</Field>
        <div className="grid grid-cols-2 gap-4">
          <Field label="City">{(id) => <input id={id} required autoComplete="address-level2" className={inputCls} />}</Field>
          <Field label="Postal code">{(id) => <input id={id} required autoComplete="postal-code" className={inputCls} />}</Field>
        </div>
        <Field label="Card number">{(id) => <input id={id} required inputMode="numeric" autoComplete="cc-number" placeholder="•••• •••• •••• ••••" className={inputCls} />}</Field>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Expiry">{(id) => <input id={id} required autoComplete="cc-exp" placeholder="MM / YY" className={inputCls} />}</Field>
          <Field label="CVC">{(id) => <input id={id} required inputMode="numeric" autoComplete="cc-csc" placeholder="•••" className={inputCls} />}</Field>
        </div>
        {summary}
        <button type="submit" className="flex w-full items-center justify-center gap-3 rounded-full bg-gold-sheen py-4 text-xs font-semibold uppercase tracking-[0.2em] text-obsidian shadow-gold transition hover:brightness-110">
          <Lock size={14} aria-hidden /> Place order · {formatPrice(total)}
        </button>
        <p className="text-center text-[0.65rem] text-silk/40">Demo checkout — no payment is processed.</p>
      </form>
    );
  }

  return (
    <div className="flex min-h-full flex-col p-6">
      <ul className="flex-1 space-y-5">
        {items.map((item) => (
          <li key={item.id} className="flex gap-4">
            <div className="relative size-24 shrink-0 overflow-hidden rounded-2xl border border-white/10" style={item.swatch ? { backgroundColor: item.swatch } : undefined}>
              {item.image && <Image src={item.image} alt="" fill sizes="96px" className="object-cover" />}
            </div>
            <div className="flex min-w-0 flex-1 flex-col">
              <div className="flex justify-between gap-2">
                <h3 className="font-display text-lg text-silk">{item.name}</h3>
                <button type="button" onClick={() => removeItem(item.id)} aria-label={`Remove ${item.name}`} className="text-silk/40 transition hover:text-gold">
                  <Trash2 size={16} />
                </button>
              </div>
              <p className="text-xs text-silk/50">{item.detail}</p>
              <div className="mt-auto flex items-center justify-between pt-2">
                <div className="flex items-center rounded-full border border-white/10">
                  <button type="button" onClick={() => changeQty(item.id, -1)} aria-label={`Decrease ${item.name} quantity`} className="grid size-8 place-items-center text-silk hover:text-gold"><Minus size={14} /></button>
                  <span aria-live="polite" className="w-6 text-center text-sm">{item.qty}</span>
                  <button type="button" onClick={() => changeQty(item.id, 1)} aria-label={`Increase ${item.name} quantity`} className="grid size-8 place-items-center text-silk hover:text-gold"><Plus size={14} /></button>
                </div>
                <span className="text-silk">{formatPrice(item.price * item.qty)}</span>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-8 space-y-5">
        {summary}
        <button type="button" onClick={() => setStep("checkout")} className="w-full rounded-full bg-gold-sheen py-4 text-xs font-semibold uppercase tracking-[0.2em] text-obsidian shadow-gold transition hover:brightness-110">
          Proceed to checkout
        </button>
      </div>
    </div>
  );
}
