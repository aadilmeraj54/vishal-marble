import { getBoringFittingImageUrl } from "@/lib/supabaseImages";

export interface BoringFittingVariant {
  label: string;
  price?: number;
  unit?: string;
}

export interface BoringFittingItem {
  id: string;
  name: string;
  category:
    | "CPVC Pipes & Fittings"
    | "PVC / UPVC Pipes"
    | "Borewell Column Pipes"
    | "Water Storage Tanks"
    | "Valves & Accessories";
  price?: number;
  unit?: string;
  variants?: BoringFittingVariant[];
  image: string;
  inStock?: boolean;
  description?: string;
}

export const BORING_FITTINGS_BUCKET = "boring-fittings-v2";

// Swap each filename below to match the exact file name inside `boring-fittings-v2`
export const boringFittings: BoringFittingItem[] = [
  {
    id: "bf-cpvc-elbow-90",
    name: "CPVC 90° Elbow",
    category: "CPVC Pipes & Fittings",
    price: 0,
    unit: "pc",
    variants: [
      { label: '1/2"', unit: "pc" },
      { label: '3/4"', unit: "pc" },
      { label: '1"', unit: "pc" },
    ],
    image: getBoringFittingImageUrl("cpvc-elbow-90.webp"),
    inStock: true,
  },
  {
    id: "bf-upvc-pipe",
    name: "UPVC Pressure Pipe",
    category: "PVC / UPVC Pipes",
    price: 0,
    unit: "length",
    variants: [
      { label: '1"', unit: "length" },
      { label: '1.5"', unit: "length" },
      { label: '2"', unit: "length" },
    ],
    image: getBoringFittingImageUrl("upvc-pipe.webp"),
    inStock: true,
  },
  {
    id: "bf-column-pipe",
    name: "Borewell Column Pipe",
    category: "Borewell Column Pipes",
    price: 0,
    unit: "length",
    variants: [
      { label: '1" Heavy', unit: "length" },
      { label: '1.25" Heavy', unit: "length" },
      { label: '1.5" Heavy', unit: "length" },
    ],
    image: getBoringFittingImageUrl("column-pipe.webp"),
    inStock: true,
  },
  {
    id: "bf-water-tank",
    name: "Multi-Layer Water Tank",
    category: "Water Storage Tanks",
    price: 0,
    unit: "tank",
    variants: [
      { label: "500L", unit: "tank" },
      { label: "1000L", unit: "tank" },
      { label: "2000L", unit: "tank" },
    ],
    image: getBoringFittingImageUrl("water-tank-1000l.webp"),
    inStock: true,
  },
];