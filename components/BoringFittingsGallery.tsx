"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Ruler, IndianRupee, Search, ShoppingBag, Plus, Minus } from "lucide-react";
import { useCart } from "@/components/CartContext";

export interface BoringProductImage {
  name: string;
  url: string;
  size?: string;
  price?: string;
}

interface Props {
  images: BoringProductImage[];
}

function formatItemTitle(filename: string): string {
  return filename
    .replace(/\.[^/.]+$/, "") // remove file extension
    .replace(/[-_]+/g, " ")   // replace dashes/underscores with spaces
    .trim();
}

function parseNumericPrice(price?: string): number {
  if (!price) return 0;
  const cleaned = price.replace(/[^0-9.]/g, "");
  const num = parseFloat(cleaned);
  return Number.isNaN(num) ? 0 : num;
}

export default function BoringFittingsGallery({ images }: Props) {
  const [search, setSearch] = useState("");
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const { items, addItem, updateQty } = useCart();

  const filtered = images.filter((item) =>
    formatItemTitle(item.name).toLowerCase().includes(search.toLowerCase())
  );

  const getQty = (name: string) => quantities[name] ?? 1;

  const setQty = (name: string, next: number) => {
    setQuantities((prev) => ({
      ...prev,
      [name]: Math.max(1, next),
    }));
  };

  const handleAdd = (item: BoringProductImage) => {
    const title = formatItemTitle(item.name);
    const id = `boring-${item.name}`;
    const qtyToAdd = getQty(item.name);
    const numericPrice = parseNumericPrice(item.price);
    const variant = item.size ?? "All Sizes";

    const existing = items.find((i) => i.id === id && i.variant === variant);
    if (existing) {
      updateQty(id, existing.quantity + qtyToAdd, variant);
    } else {
      addItem({
        id,
        name: title,
        category: "Boring & Plumbing",
        price: numericPrice,
        unit: "piece",
        variant,
      });
      if (qtyToAdd > 1) {
        setTimeout(() => {
          updateQty(id, qtyToAdd, variant);
        }, 0);
      }
    }
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header & Search */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[#223631]">
            All Boring &amp; Fitting Products ({filtered.length})
          </h2>
          <p className="text-sm text-gray-600">
            Showing all available pipes, fittings, and boring items with size and price.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search item..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white py-2 pl-9 pr-4 text-sm text-gray-900 focus:border-[#223631] focus:outline-none focus:ring-1 focus:ring-[#223631]"
          />
        </div>
      </div>

      {/* Single Unified Block Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-300 bg-white p-12 text-center text-gray-500">
          No photos found. Make sure <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> is set in{" "}
          <code>.env.local</code> and your <code>products</code> bucket is public.
        </div>
      ) : (
        <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-6">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {filtered.map((item) => {
              const title = formatItemTitle(item.name);
              const qty = getQty(item.name);

              return (
                <div
                  key={item.name}
                  className="group flex flex-col overflow-hidden rounded-xl border border-gray-100 bg-[#F9F8F6] transition hover:border-[#223631]/40 hover:shadow-md"
                >
                  {/* Product Photo */}
                  <div className="relative aspect-square w-full overflow-hidden bg-white">
                    <Image
                      src={item.url}
                      alt={title}
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 20vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  {/* Details: Name, Size & Price */}
                  <div className="flex flex-1 flex-col justify-between p-3">
                    <h3 className="line-clamp-2 text-xs font-semibold text-[#223631] sm:text-sm">
                      {title}
                    </h3>

                    <div className="mt-2 space-y-1 border-t border-gray-200 pt-2 text-xs">
                      <div className="flex items-center justify-between text-gray-700">
                        <span className="flex items-center gap-1 font-medium">
                          <Ruler className="h-3 w-3 text-[#223631]" />
                          Size:
                        </span>
                        <span className="font-semibold text-gray-900">
                          {item.size ?? "All Sizes"}
                        </span>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-1 font-medium text-gray-700">
                          <IndianRupee className="h-3 w-3 text-[#8C0A09]" />
                          Price:
                        </span>
                        <span className="font-bold text-[#8C0A09]">
                          {item.price ?? "Ask Rate"}
                        </span>
                      </div>
                    </div>

                    {/* Quantity Stepper + Add to Quote Cart */}
                    <div className="mt-3 flex items-center gap-2">
                      <div className="flex items-center rounded-lg border border-gray-300 bg-white">
                        <button
                          type="button"
                          onClick={() => setQty(item.name, qty - 1)}
                          className="p-1.5 text-gray-600 hover:text-[#223631]"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="min-w-[1.75rem] text-center text-xs font-semibold text-gray-900">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => setQty(item.name, qty + 1)}
                          className="p-1.5 text-gray-600 hover:text-[#223631]"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleAdd(item)}
                        className="flex flex-1 items-center justify-center gap-1 rounded-lg bg-[#8C0A09] px-2 py-1.5 text-xs font-semibold text-white transition hover:bg-[#700807]"
                      >
                        <ShoppingBag className="h-3 w-3" />
                        Add
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
