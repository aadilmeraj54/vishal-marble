"use client";

import { useState } from "react";
import { ShoppingBag, Minus, Plus, IndianRupee } from "lucide-react";
import { useCart } from "./CartContext";

interface GraniteAddToCartProps {
  name: string;
  imageUrl?: string;
  ratePerSqFt?: number;
  defaultSqFt?: number;
}

export default function GraniteAddToCart({
  name,
  ratePerSqFt = 100,
}: GraniteAddToCartProps) {
  const { addItem } = useCart();
  const [sqFt, setSqFt] = useState<number>(1);
  const [added, setAdded] = useState(false);

  const totalPrice = sqFt * ratePerSqFt;

  function decrease() {
    setSqFt((prev) => Math.max(1, prev - 1));
  }

  function increase() {
    setSqFt((prev) => prev + 1);
  }

  function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    const val = parseInt(e.target.value, 10);
    setSqFt(isNaN(val) || val < 1 ? 1 : val);
  }

  function handleAdd() {
    const id = `granite-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
    addItem(
      {
        id,
        name,
        category: "Granite",
        price: ratePerSqFt,
        unit: "sq. ft.",
        variant: "Per sq. ft.",
      },
      sqFt
    );
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  }

  return (
    <div className="pt-3 border-t border-gray-200 space-y-3">
      {/* Price Row */}
      <div className="flex items-center justify-between text-sm">
        <span className="flex items-center gap-1.5 text-gray-600">
          <IndianRupee className="w-4 h-4 text-[#8C0A09]" />
          Price:
        </span>
        <span className="font-semibold text-[#8C0A09]">
          ₹{ratePerSqFt} / sq. ft.
        </span>
      </div>

      {/* Live Total Preview */}
      <div className="flex items-center justify-between text-xs text-gray-500">
        <span>Total ({sqFt} sq. ft.):</span>
        <span className="font-semibold text-gray-800">
          ₹{totalPrice.toLocaleString("en-IN")}
        </span>
      </div>

      {/* Stepper + Add Button */}
      <div className="flex items-center gap-2.5">
        <div className="flex items-center border border-gray-300 rounded-xl overflow-hidden bg-white h-10">
          <button
            type="button"
            onClick={decrease}
            className="w-9 h-full flex items-center justify-center text-gray-600 hover:bg-gray-100 transition-colors"
            aria-label="Decrease square feet"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <input
            type="number"
            min={1}
            value={sqFt}
            onChange={handleInputChange}
            className="w-12 text-center text-sm font-semibold text-gray-900 focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
          />
          <button
            type="button"
            onClick={increase}
            className="w-9 h-full flex items-center justify-center text-gray-600 hover:bg-gray-100 transition-colors"
            aria-label="Increase square feet"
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
          {added ? "Added!" : "Add"}
        </button>
      </div>
    </div>
  );
}
