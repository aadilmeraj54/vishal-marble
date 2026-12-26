export type SizeVariant = {
  size: string;   // e.g. '2"', '3"', '500L'
  price: number;  // price in ₹ for that exact size
  inStock: boolean;
};

export type FittingItem = {
  id: string;
  name: string;
  category:
    | "CPVC Pipes"
    | "PVC / UPVC"
    | "Borewell Pipes"
    | "Water Tanks"
    | "Valves & Fittings";
  brand: string;
  unit: string; // e.g. "10 ft length", "piece", "tank"
  tag?: string;
  variants: SizeVariant[];
};

// EDIT ANY PRODUCT, SIZE, OR PRICE HERE — the page updates automatically!
export const BORING_FITTINGS_DATA: FittingItem[] = [
  {
    id: "bf-pvc-pipe",
    name: "PVC / UPVC Plumbing Pipe",
    category: "PVC / UPVC",
    brand: "Schedule 40",
    unit: "10 ft length",
    tag: "Best Seller",
    variants: [
      { size: '½"', price: 160, inStock: true },
      { size: '¾"', price: 210, inStock: true },
      { size: '1"', price: 290, inStock: true },
      { size: '1½"', price: 440, inStock: true },
      { size: '2"', price: 610, inStock: true },
      { size: '3"', price: 920, inStock: true },
      { size: '4"', price: 1280, inStock: true },
    ],
  },
  {
    id: "bf-cpvc-pipe",
    name: "CPVC Hot & Cold Water Pipe",
    category: "CPVC Pipes",
    brand: "Heavy Duty (SDR 11)",
    unit: "10 ft length",
    tag: "Popular",
    variants: [
      { size: '½"', price: 240, inStock: true },
      { size: '¾"', price: 320, inStock: true },
      { size: '1"', price: 460, inStock: true },
      { size: '1¼"', price: 640, inStock: true },
      { size: '1½"', price: 820, inStock: true },
      { size: '2"', price: 1150, inStock: true },
    ],
  },
  {
    id: "bf-borewell-column",
    name: "Borewell Column Pipe",
    category: "Borewell Pipes",
    brand: "Submersible Grade",
    unit: "10 ft length",
    tag: "Heavy Duty",
    variants: [
      { size: '1¼"', price: 780, inStock: true },
      { size: '1½"', price: 950, inStock: true },
      { size: '2"', price: 1280, inStock: true },
      { size: '3"', price: 1950, inStock: true },
      { size: '4"', price: 2650, inStock: true },
    ],
  },
  {
    id: "bf-water-tank",
    name: "Triple-Layer Water Storage Tank",
    category: "Water Tanks",
    brand: "Food Grade UV",
    unit: "tank",
    variants: [
      { size: "500L", price: 3600, inStock: true },
      { size: "750L", price: 5200, inStock: true },
      { size: "1000L", price: 6800, inStock: true },
      { size: "1500L", price: 9900, inStock: true },
      { size: "2000L", price: 13200, inStock: true },
    ],
  },
  {
    id: "bf-brass-valve",
    name: "Brass Ball Valve (Threaded)",
    category: "Valves & Fittings",
    brand: "Lead-Free Brass",
    unit: "piece",
    variants: [
      { size: '½"', price: 280, inStock: true },
      { size: '¾"', price: 390, inStock: true },
      { size: '1"', price: 540, inStock: true },
      { size: '1½"', price: 890, inStock: true },
      { size: '2"', price: 1250, inStock: true },
    ],
  },
];