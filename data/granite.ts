export const GRANITE_BUCKET = "granite-tiles";
export const DEFAULT_AREA_SQFT = 100;

export interface GraniteItem {
  id: string;
  name: string;
  finish: "Polished" | "Flamed" | "Leather" | "Vitrified";
  ratePerSqFt: number;
  imageFile: string;
}

export const GRANITE_ITEMS: GraniteItem[] = [
  {
    id: "granite-slab-1",
    name: "Granite Slab",
    finish: "Polished",
    ratePerSqFt: 100,
    imageFile: "granite-1.png",
  },
];

export function estimateForArea(ratePerSqFt: number = 100, sqFt: number = DEFAULT_AREA_SQFT) {
  return ratePerSqFt * sqFt;
}
