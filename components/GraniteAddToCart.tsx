"use client";

import { useState } from "react";

interface GraniteAddToCartProps {
  name: string;
  imageUrl: string;
  ratePerSqFt?: number;
  defaultSqFt?: number;
}

export default function GraniteAddToCart({
  name,
  imageUrl,
  ratePerSqFt = 100,
  defaultSqFt = 100,
}: GraniteAddToCartProps) {
  const [added, setAdded] = useState(false);

  function handleAdd() {
    try {
      const storageKey = "vishal_marble_cart";
      const raw = localStorage.getItem(storageKey);
      const cart = raw ? JSON.parse(raw) : [];

      const id = `granite-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
      const existingIndex = Array.isArray(cart)
        ? cart.findIndex((item: { id?: string }) => item.id === id)
        : -1;

      const entry = {
        id,
        name,
        category: "Granite",
        unit: "sq. ft.",
        price: ratePerSqFt,
        quantity: defaultSqFt,
        image: imageUrl,
      };

      if (existingIndex >= 0) {
        cart[existingIndex].quantity =
          Number(cart[existingIndex].quantity || 0) + defaultSqFt;
      } else {
        cart.push(entry);
      }

      localStorage.setItem(storageKey, JSON.stringify(cart));
      window.dispatchEvent(new Event("storage"));
      window.dispatchEvent(new CustomEvent("cart-updated", { detail: cart }));
      setAdded(true);
      setTimeout(() => setAdded(false), 1500);
    } catch {
      // Fallback if storage key differs in your cart provider
    }
  }

  return (
    <button
      type="button"
      onClick={handleAdd}
      className="w-full bg-[#8C0A09] hover:bg-[#700807] text-white text-sm font-medium py-2.5 rounded-lg transition-colors"
    >
      {added ? "Added (100 sq. ft.)" : `Add 100 sq. ft. to Cart (₹${ratePerSqFt * defaultSqFt})`}
    </button>
  );
}
