export interface CatalogProduct {
  id: string;
  name: string;
  category: "Marble" | "Granite";
  pricePerSqFt: number;
  unit: string;
  finish: string;
  image: string;
}

export const MARBLE_PRODUCTS: CatalogProduct[] = [
  { id: "m-1", name: "Italian Statuario Marble", category: "Marble", pricePerSqFt: 100, unit: "sq. ft.", finish: "Polished", image: "/images/marble-1.jpg" },
  { id: "m-2", name: "Makrana White Marble", category: "Marble", pricePerSqFt: 100, unit: "sq. ft.", finish: "Polished", image: "/images/marble-2.jpg" },
  { id: "m-3", name: "Carrara White Marble", category: "Marble", pricePerSqFt: 100, unit: "sq. ft.", finish: "Honed", image: "/images/marble-3.jpg" },
  { id: "m-4", name: "Botticino Classic Marble", category: "Marble", pricePerSqFt: 100, unit: "sq. ft.", finish: "Polished", image: "/images/marble-4.jpg" },
  { id: "m-5", name: "Green Forest Marble", category: "Marble", pricePerSqFt: 100, unit: "sq. ft.", finish: "Polished", image: "/images/marble-5.jpg" },
  { id: "m-6", name: "Rainforest Brown Marble", category: "Marble", pricePerSqFt: 100, unit: "sq. ft.", finish: "Matte", image: "/images/marble-6.jpg" },
  { id: "m-7", name: "Katni Beige Marble", category: "Marble", pricePerSqFt: 100, unit: "sq. ft.", finish: "Polished", image: "/images/marble-7.jpg" },
  { id: "m-8", name: "Agaria White Marble", category: "Marble", pricePerSqFt: 100, unit: "sq. ft.", finish: "Polished", image: "/images/marble-8.jpg" },
  { id: "m-9", name: "Jaisalmer Yellow Marble", category: "Marble", pricePerSqFt: 100, unit: "sq. ft.", finish: "Polished", image: "/images/marble-9.jpg" },
  { id: "m-10", name: "Morwad White Marble", category: "Marble", pricePerSqFt: 100, unit: "sq. ft.", finish: "Polished", image: "/images/marble-10.jpg" },
];

export const GRANITE_PRODUCTS: CatalogProduct[] = [
  { id: "g-1", name: "Black Galaxy Granite", category: "Granite", pricePerSqFt: 100, unit: "sq. ft.", finish: "Polished", image: "/images/granite-1.jpg" },
  { id: "g-2", name: "Absolute Black Granite", category: "Granite", pricePerSqFt: 100, unit: "sq. ft.", finish: "Polished", image: "/images/granite-2.jpg" },
  { id: "g-3", name: "Tan Brown Granite", category: "Granite", pricePerSqFt: 100, unit: "sq. ft.", finish: "Polished", image: "/images/granite-3.jpg" },
  { id: "g-4", name: "Steel Grey Granite", category: "Granite", pricePerSqFt: 100, unit: "sq. ft.", finish: "Leather", image: "/images/granite-4.jpg" },
  { id: "g-5", name: "Kashmir White Granite", category: "Granite", pricePerSqFt: 100, unit: "sq. ft.", finish: "Polished", image: "/images/granite-5.jpg" },
  { id: "g-6", name: "Lakha Red Granite", category: "Granite", pricePerSqFt: 100, unit: "sq. ft.", finish: "Polished", image: "/images/granite-6.jpg" },
  { id: "g-7", name: "Rosy Pink Granite", category: "Granite", pricePerSqFt: 100, unit: "sq. ft.", finish: "Polished", image: "/images/granite-7.jpg" },
];

export const ALL_CATALOG_PRODUCTS: CatalogProduct[] = [
  ...MARBLE_PRODUCTS,
  ...GRANITE_PRODUCTS,
];
