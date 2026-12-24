export type Season = "SS" | "FW";
export type Gender = "Women" | "Men" | "Unisex";
export type FabricType = "Silk" | "Wool" | "Tulle" | "Velvet";
export type Silhouette = "Sculpted" | "Structured" | "Voluminous" | "Draped";

export interface Look {
  id: string;
  name: string;
  season: Season;
  year: number;
  fabric: string;
  fabricType: FabricType;
  silhouette: Silhouette;
  gender: Gender;
  price: number;
  image: string;
  alt: string;
}

/** Placement + physics config for a floating hero card. */
export interface HeroCardConfig {
  look: Look;
  /** Tailwind classes controlling absolute position and responsive width. */
  className: string;
  /** 0–1 — how strongly the card reacts to the pointer (parallax depth). */
  depth: number;
  /** Resting rotation in degrees. */
  rotate: number;
  /** Scroll parallax speed multiplier for GSAP ScrollTrigger. */
  scrollSpeed: number;
  /** Delay (s) for the float animation & entrance so cards drift out-of-phase. */
  delay: number;
  priority?: boolean;
}

/** A line in the shopping bag — either a catalogue look or a bespoke build. */
export interface CartItem {
  id: string;
  name: string;
  detail: string;
  price: number;
  qty: number;
  image?: string;
  swatch?: string;
}

export type DrawerKind = "bag" | "booking" | null;
