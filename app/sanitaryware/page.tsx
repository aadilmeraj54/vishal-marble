"use client";

import { useState } from "react";
import { Minus, Plus, ShoppingBag, Droplets } from "lucide-react";
import { useCart } from "@/components/CartContext";

type SanitaryItem = {
  id: string;
  name: string;
  categoryLabel: string;
  spec: string;
  price: number; // Set 0 for "Ask Rate / Custom Quote"
  unit: string;
};

const SANITARY_ITEMS: SanitaryItem[] = [
  {
    id: "sanitary-wash-basin",
    name: "Countertop Ceramic Wash Basin",
    categoryLabel: "Wash Basins",
    spec: "Glossy White Ceramic",
    price: 0,
    unit: "piece",
  },
  {
    id: "sanitary-wall-hung-wc",
    name: "Wall-Hung Western Commode",
    categoryLabel: "Commode / WC",
    spec: "Soft-Close Seat Cover",
    price: 0,
    unit: "set",
  },
  {
    id: "sanitary-rain-shower",
    name: "Overhead Rain Shower Set",
    categoryLabel: "Showers & Mixers",
    spec: "Stainless Steel / Chrome",
    price: 0,
    unit: "set",
  },
  {
    id: "sanitary-pillar-cock",
    name: "Brass Basin Mixer / Pillar Cock",
    categoryLabel: "Taps & Faucets",
    spec: "Single Lever, Chrome Finish",
    price: 0,
    unit: "piece",
  },
  {
    id: "sanitary-floor-drain",
    name: "SS Anti-Cockroach Floor Drain",
    categoryLabel: "Bath Accessories",
    spec: "5x5 Inch Stainless Steel",
    price: 0,
    unit: "piece",
  },
  {
    id: "sanitary-flush-tank",
    name: "Dual-Flush Concealed Cistern",
    categoryLabel: "Cisterns & Tanks",
    spec: "Heavy-Duty PVC Body",
    price: 0,
    unit: "set",
  },
];

function SanitaryCard({ item }: { item: SanitaryItem }) {
  const { addItem } = useCart();
  const [qty, setQty] = useState<number>(1);
  const [added, setAdded] = useState(false);

  function handleAdd() {
    for (let i = 0; i < qty; i += 1) {
      addItem({
        id: item.id,
        name: item.name,
        category: "Sanitaryware",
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
          <Droplets className="w-5 h-5 mb-1.5 text-[#8C0A09]" />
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

export default function SanitarywarePage() {
  return (
    <main className="min-h-screen bg-[#F9F8F6]">
      <section className="bg-[#223631] text-white py-14 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs uppercase tracking-widest text-white/70">
            Bath &amp; Plumbing Solutions
          </p>
          <h1 className="text-4xl font-bold mt-2">Sanitaryware</h1>
          <p className="text-white/80 mt-2">
            Wash basins, commodes, showers, faucets, and bathroom fittings—add items directly to your WhatsApp quote cart.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto py-10 px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {SANITARY_ITEMS.map((item) => (
          <SanitaryCard key={item.id} item={item} />
        ))}
      </section>
    </main>
  );
}
