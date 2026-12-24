import type { FabricType, Gender, HeroCardConfig, Look, Season, Silhouette } from "@/types";

export const looks: Look[] = [
  { id: "aurum-01", name: "Aurum Drape", season: "SS", year: 2027, fabric: "Silk Charmeuse", fabricType: "Silk", silhouette: "Sculpted", gender: "Women", price: 6400, image: "/looks/gold-gown.jpg", alt: "Model wearing a sculptural champagne-gold silk gown" },
  { id: "noir-02", name: "Noir Architecte", season: "FW", year: 2026, fabric: "Virgin Wool", fabricType: "Wool", silhouette: "Structured", gender: "Unisex", price: 4200, image: "/looks/black-coat.jpg", alt: "Model in a long black wool coat with exaggerated shoulders" },
  { id: "nuage-03", name: "Nuage Éthéré", season: "SS", year: 2027, fabric: "Tulle & Organza", fabricType: "Tulle", silhouette: "Voluminous", gender: "Women", price: 7800, image: "/looks/ivory-tulle.jpg", alt: "Model in a floating ivory tulle and organza gown" },
  { id: "minuit-04", name: "Minuit Brodé", season: "FW", year: 2026, fabric: "Silk Velvet", fabricType: "Velvet", silhouette: "Draped", gender: "Women", price: 5600, image: "/looks/velvet-drape.jpg", alt: "Model in a midnight velvet dress with gold embroidery" },
  { id: "onyx-05", name: "Onyx Tailleur", season: "FW", year: 2026, fabric: "Super 150s Wool", fabricType: "Wool", silhouette: "Structured", gender: "Men", price: 3900, image: "/looks/obsidian-suit.jpg", alt: "Male model in a black wool tailored suit with satin lapels" },
  { id: "perle-06", name: "Perle Liquide", season: "SS", year: 2027, fabric: "Duchess Satin", fabricType: "Silk", silhouette: "Draped", gender: "Women", price: 5100, image: "/looks/pearl-satin.jpg", alt: "Model in a pearl-white bias-cut satin gown" },
  { id: "voile-07", name: "Voile Nocturne", season: "SS", year: 2027, fabric: "Silk Organza", fabricType: "Tulle", silhouette: "Sculpted", gender: "Unisex", price: 6900, image: "/looks/veil-cape.jpg", alt: "Model in a floating sheer black organza cape" },
  { id: "grenat-08", name: "Grenat Soirée", season: "FW", year: 2026, fabric: "Cotton Velvet", fabricType: "Velvet", silhouette: "Sculpted", gender: "Men", price: 3600, image: "/looks/burgundy-velvet.jpg", alt: "Male model in a burgundy velvet dinner jacket" },
];

export const seasons: Season[] = ["SS", "FW"];
export const fabricTypes: FabricType[] = ["Silk", "Wool", "Tulle", "Velvet"];
export const silhouettes: Silhouette[] = ["Sculpted", "Structured", "Voluminous", "Draped"];
export const genders: Gender[] = ["Women", "Men", "Unisex"];

const byId = (id: string): Look => {
  const look = looks.find((l) => l.id === id);
  if (!look) throw new Error(`Unknown look: ${id}`);
  return look;
};

export const heroCards: HeroCardConfig[] = [
  {
    look: byId("aurum-01"),
    className: "left-[3%] top-[20%] w-[34vw] max-w-[150px] md:left-[5%] md:max-w-[220px] lg:max-w-[260px]",
    depth: 0.9,
    rotate: -6,
    scrollSpeed: 0.35,
    delay: 0,
    priority: true,
  },
  {
    look: byId("noir-02"),
    className: "right-[3%] top-[14%] w-[30vw] max-w-[130px] md:right-[6%] md:max-w-[200px] lg:max-w-[240px]",
    depth: 0.6,
    rotate: 5,
    scrollSpeed: 0.2,
    delay: 0.8,
    priority: true,
  },
  {
    look: byId("nuage-03"),
    className: "bottom-[10%] right-[8%] hidden w-[18vw] max-w-[190px] md:block lg:right-[12%] lg:max-w-[210px]",
    depth: 1.2,
    rotate: -3,
    scrollSpeed: 0.5,
    delay: 1.6,
  },
  {
    look: byId("minuit-04"),
    className: "bottom-[12%] left-[10%] hidden w-[15vw] max-w-[170px] md:block lg:left-[14%]",
    depth: 0.4,
    rotate: 7,
    scrollSpeed: 0.12,
    delay: 2.4,
  },
];
