export type FabricId = "silk" | "velvet" | "wool" | "tulle" | "satin";
export type SilhouetteId = "column" | "aline" | "mermaid" | "ballgown";

export interface FabricOption {
  id: FabricId;
  label: string;
  note: string;
  priceMultiplier: number;
  leadWeeks: number;
  /** Surface-fold amplitude (pleating) applied to the 3D model. */
  fold: number;
  material: {
    roughness: number;
    metalness: number;
    sheen: number;
    opacity: number;
    clearcoat: number;
  };
}

export interface ColorOption {
  id: string;
  label: string;
  hex: string;
}

export interface SilhouetteOption {
  id: SilhouetteId;
  label: string;
  note: string;
  basePrice: number;
  leadWeeks: number;
  /** [y, radius] control points from hem (y=0) up to the waist (y=2). */
  lower: [number, number][];
}

export const fabrics: FabricOption[] = [
  { id: "silk", label: "Silk Charmeuse", note: "Liquid, luminous drape", priceMultiplier: 1.2, leadWeeks: 6, fold: 0.03, material: { roughness: 0.28, metalness: 0.15, sheen: 1, opacity: 1, clearcoat: 0.4 } },
  { id: "satin", label: "Duchess Satin", note: "Structured high-sheen body", priceMultiplier: 1.1, leadWeeks: 6, fold: 0.015, material: { roughness: 0.18, metalness: 0.3, sheen: 0.6, opacity: 1, clearcoat: 0.8 } },
  { id: "velvet", label: "Silk Velvet", note: "Deep, light-absorbing pile", priceMultiplier: 1.35, leadWeeks: 8, fold: 0.04, material: { roughness: 0.95, metalness: 0, sheen: 1, opacity: 1, clearcoat: 0 } },
  { id: "wool", label: "Virgin Wool Crepe", note: "Matte, architectural", priceMultiplier: 1, leadWeeks: 5, fold: 0.01, material: { roughness: 0.85, metalness: 0, sheen: 0.2, opacity: 1, clearcoat: 0 } },
  { id: "tulle", label: "Silk Tulle", note: "Weightless, translucent", priceMultiplier: 1.5, leadWeeks: 9, fold: 0.07, material: { roughness: 0.45, metalness: 0.05, sheen: 0.8, opacity: 0.62, clearcoat: 0.1 } },
];

export const colorways: ColorOption[] = [
  { id: "champagne", label: "Champagne", hex: "#D9BC73" },
  { id: "obsidian", label: "Obsidian", hex: "#15151A" },
  { id: "ivory", label: "Ivory", hex: "#EFE8DA" },
  { id: "bordeaux", label: "Bordeaux", hex: "#6B1420" },
  { id: "midnight", label: "Midnight", hex: "#14213D" },
  { id: "emerald", label: "Emerald", hex: "#0F5A46" },
];

export const silhouetteOptions: SilhouetteOption[] = [
  { id: "column", label: "Column", note: "Clean, vertical line", basePrice: 4200, leadWeeks: 0, lower: [[0, 0.42], [0.8, 0.46], [1.4, 0.44], [2, 0.36]] },
  { id: "aline", label: "A-Line", note: "Soft, graceful flare", basePrice: 4800, leadWeeks: 1, lower: [[0, 0.95], [0.8, 0.7], [1.4, 0.52], [2, 0.36]] },
  { id: "mermaid", label: "Mermaid", note: "Fitted to the knee", basePrice: 5600, leadWeeks: 2, lower: [[0, 0.82], [0.35, 0.45], [0.9, 0.38], [1.4, 0.46], [2, 0.36]] },
  { id: "ballgown", label: "Ball Gown", note: "Full sculpted volume", basePrice: 7200, leadWeeks: 3, lower: [[0, 1.5], [0.6, 1.2], [1.2, 0.8], [1.6, 0.5], [2, 0.36]] },
];

/** Shared bodice from waist (y=2) to neck (y=3.2). */
export const upperBody: [number, number][] = [
  [2, 0.36], [2.25, 0.38], [2.5, 0.4], [2.75, 0.34], [2.95, 0.27], [3.1, 0.2], [3.2, 0.12],
];

export const GARMENT_HEIGHT = 3.2;

export interface Measurements {
  height: number;
  bust: number;
  waist: number;
  hips: number;
}

export const defaultMeasurements: Measurements = { height: 172, bust: 90, waist: 70, hips: 96 };

const SIZES = ["XS", "S", "M", "L", "XL"] as const;

/** Maps bust & hips to a house size (larger of the two wins). */
export function recommendSize({ bust, hips }: Measurements): (typeof SIZES)[number] {
  const idx = (v: number, cuts: number[]) => cuts.filter((c) => v >= c).length;
  const i = Math.max(idx(bust, [84, 90, 96, 102]), idx(hips, [90, 96, 102, 108]));
  return SIZES[Math.min(i, SIZES.length - 1)];
}

export function quote(sil: SilhouetteOption, fab: FabricOption) {
  return {
    price: Math.round((sil.basePrice * fab.priceMultiplier + 450) / 50) * 50,
    weeks: fab.leadWeeks + sil.leadWeeks + 4,
  };
}
