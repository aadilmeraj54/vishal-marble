"use client";

import { useState } from "react";
import { Minus, Plus, ShoppingBag, Layers } from "lucide-react";
import { useCart } from "@/components/CartContext";

type TileItem = {
  id: string;
  name: string;
  categoryLabel: string;
  spec: string;
  price: number; // Set 0 for "Ask Rate / Custom Quote"
  unit: string;
};

const FLOOR_TILES: TileItem[] = [
  {
    id: "floor-gvt-vitrified",
    name: "Glazed Vitrified Tile (GVT)",
    categoryLabel: "Living & Bedroom",
    spec: "600 × 1200 mm · Matte / Glossy",
    price: 0,
    unit: "sq. ft.",
  },
  {
    id: "floor-double-charge",
    name: "Double Charge Vitrified Tile",
    categoryLabel: "High-Traffic Floors",
    spec: "800 × 800 mm · Nano Polished",
    price: 0,
    unit: "sq. ft.",
  },
  {
    id: "floor-wooden-plank",
    name: "Wooden Plank Floor Tile",
    categoryLabel: "Bedroom & Balcony",
    spec: "200 × 1200 mm · Anti-Skid Matte",
    price: 0,
    unit: "sq. ft.",
  },
  {
    id: "floor-parking-heavy",
    name: "Heavy-Duty Parking Tile",
    categoryLabel: "Outdoor & Driveway",
    spec: "400 × 400 mm · 12mm Thick",
    price: 0,
    unit: "sq. ft.",
  },
];

function TileCard({ item }: { item: TileItem }) {
  const { addItem } = useCart();
  const [qty, setQty] = useState<number>(1);
  const [added, setAdded] = useState(false);

  function handleAdd() {
    for (let i = 0; i < qty; i += 1) {
      addItem({
        id: item.id,
        name: item.name,
        category: "Floor Tiles",
        price: item.price,
        unit: item.unit,
        variant: item.spec,
      });
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  }

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-5 flex flex-col justify-between shadow-sm">
      <div>
        <div className="h-40 rounded-xl bg-[#223631]/10 flex flex-col items-center justify-center text-[#223631] px-4 text-center mb-4">
          <Layers className="w-5 h-5 mb-1.5 text-[#8C0A09]" />
          <span className="text-xs uppercase tracking-wider font-semibold">
            {item.categoryLabel}
          </span>
          <span className="text-xs text-gray-600 mt-0.5">{item.spec}</span>
        </div>
        <h2 className="text-lg font-semibold text-gray-900">{item.name}</h2>
        <p className="text-sm text-[#8C0A09] font-medium mt-1">
          {item.price > 0
            ? `₹${item.price.toLocaleString("en-IN")} / ${item.unit}`
            : "Ask Rate / Custom Quote"}
        </p>
      </div>

      <div className="pt-4 mt-4 border-t border-gray-200 flex items-center gap-2.5">
        <div className="flex items-center border border-gray-300 rounded-xl overflow-hidden bg-white h-10">
          <button
            type="button"
            onClick={() => setQty((prev) => Math.max(1, prev - 1))}
            className="w-9 h-full flex items-center justify-center text-gray-600 hover:bg-gray-100"
            aria-label="Decrease quantity"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <span className="w-10 text-center text-sm font-semibold text-gray-900">
            {qty}
          </span>
          <button
            type="button"
            onClick={() => setQty((prev) => prev + 1)}
            className="w-9 h-full flex items-center justify-center text-gray-600 hover:bg-gray-100"
            aria-label="Increase quantity"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className="flex-1 h-10 bg-[#8C0A09] hover:bg-[#700807] text-white text-sm font-semibold rounded-xl flex items-center justify-center gap-2 transition-colors"
        >
          <ShoppingBag className="w-4 h-4" />
          {added ? "Added!" : "Add to Quote"}
        </button>
      </div>
    </div>
  );
}

export default function FloorTilesPage() {
  return (
    <main className="min-h-screen bg-[#F9F8F6]">
      <section className="bg-[#223631] text-white py-14 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs uppercase tracking-widest text-white/70">
            Durable Flooring
          </p>
          <h1 className="text-4xl font-bold mt-2">Floor Tiles</h1>
          <p className="text-white/80 mt-2">
            GVT, double-charge vitrified, wooden plank, and heavy-duty parking tiles—add items directly to your WhatsApp quote cart.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto py-10 px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {FLOOR_TILES.map((item) => (
          <TileCard key={item.id} item={item} />
        ))}
      </section>
    </main>
  );
}
