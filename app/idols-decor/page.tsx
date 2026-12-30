"use client";

import { useState } from "react";
import { Minus, Plus, ShoppingBag, Sparkles } from "lucide-react";
import { useCart } from "@/components/CartContext";

type ShowcaseItem = {
  id: string;
  name: string;
  categoryLabel: string;
  finish: string;
  price: number; // Set 0 if you prefer "Ask Rate" in the UI
  unit: string;
};

const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: "idol-ganesha-white",
    name: "Marble Ganesha Idol",
    categoryLabel: "Hindu Idols",
    finish: "Hand-Carved Makrana",
    price: 0,
    unit: "piece",
  },
  {
    id: "idol-radha-krishna",
    name: "Radha Krishna Statue",
    categoryLabel: "Hindu Idols",
    finish: "Fine Sculpted Finish",
    price: 0,
    unit: "piece",
  },
  {
    id: "decor-marble-plate",
    name: "Carved Marble Plate / Thali",
    categoryLabel: "Showcase Plates",
    finish: "Inlay / Polished Rim",
    price: 0,
    unit: "piece",
  },
  {
    id: "decor-urli-bowl",
    name: "Marble Urli & Centerpiece",
    categoryLabel: "Home & Temple Decor",
    finish: "Honed Natural Stone",
    price: 0,
    unit: "piece",
  },
];

function ShowcaseCard({ item }: { item: ShowcaseItem }) {
  const { addItem } = useCart();
  const [qty, setQty] = useState<number>(1);
  const [added, setAdded] = useState(false);

  function handleAdd() {
    for (let i = 0; i < qty; i += 1) {
      addItem({
        id: item.id,
        name: item.name,
        category: item.categoryLabel,
        price: item.price,
        unit: item.unit,
        variant: item.finish,
      });
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  }

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-5 flex flex-col justify-between shadow-sm">
      <div>
        <div className="h-40 rounded-xl bg-[#223631]/10 flex flex-col items-center justify-center text-[#223631] px-4 text-center mb-4">
          <Sparkles className="w-5 h-5 mb-1.5 text-[#8C0A09]" />
          <span className="text-xs uppercase tracking-wider font-semibold">
            {item.categoryLabel}
          </span>
          <span className="text-xs text-gray-600 mt-0.5">{item.finish}</span>
        </div>
        <h2 className="text-lg font-semibold text-gray-900">{item.name}</h2>
        <p className="text-sm text-[#8C0A09] font-medium mt-1">
          {item.price > 0 ? `₹${item.price.toLocaleString("en-IN")} / ${item.unit}` : "Ask Rate / Custom Quote"}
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

export default function IdolsDecorPage() {
  return (
    <main className="min-h-screen bg-[#F9F8F6]">
      <section className="bg-[#223631] text-white py-14 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs uppercase tracking-widest text-white/70">
            Artisan Showcase
          </p>
          <h1 className="text-4xl font-bold mt-2">
            Marble Idols, Plates &amp; Decor
          </h1>
          <p className="text-white/80 mt-2">
            Hand-carved Hindu idols, showcase plates, and temple/home pieces—add items to your WhatsApp quote cart.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto py-10 px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {SHOWCASE_ITEMS.map((item) => (
          <ShowcaseCard key={item.id} item={item} />
        ))}
      </section>
    </main>
  );
}
