"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Search, ShoppingBag, MessageCircle, Wrench, Droplets } from "lucide-react";
import {
  BORING_FITTINGS_DATA,
  type FittingItem,
  type SizeVariant,
} from "@/data/boringFittings";

const categories = [
  "All",
  "CPVC Pipes",
  "PVC / UPVC",
  "Borewell Pipes",
  "Water Tanks",
  "Valves & Fittings",
] as const;

export default function BoringFittingsPage() {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof categories)[number]>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedVariants, setSelectedVariants] = useState<Record<string, number>>({});

  const filteredProducts = useMemo(() => {
    return BORING_FITTINGS_DATA.filter((item) => {
      const matchesCategory =
        selectedCategory === "All" || item.category === selectedCategory;
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.variants.some((v) =>
          v.size.toLowerCase().includes(searchQuery.toLowerCase())
        );
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const handleSelectVariant = (productId: string, variantIdx: number) => {
    setSelectedVariants((prev) => ({ ...prev, [productId]: variantIdx }));
  };

  const handleWhatsAppInquiry = (product: FittingItem, variant: SizeVariant) => {
    const message = encodeURIComponent(
      `Hello Vishal Marble, I'm interested in *${product.name}* (Size: ${variant.size}) at ₹${variant.price}/${product.unit}. Please share availability.`
    );
    window.open(`https://wa.me/91XXXXXXXXXX?text=${message}`, "_blank");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      {/* Page Header */}
      <div className="mb-10">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8C0A09]">
          Borewell &amp; Plumbing Supply
        </p>
        <h1 className="font-serif text-4xl font-bold text-[#223631] mt-2">
          Boring &amp; Plumbing Fittings
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#1C1C1C]/75 max-w-2xl">
          Every pipe, valve, and tank comes in multiple sizes with individual pricing.
          Select your exact size (e.g. 2&quot;, 3&quot;, 4&quot;) to see live rates.
        </p>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-10">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === cat
                  ? "bg-[#8C0A09] text-white"
                  : "bg-white text-[#223631] border border-[#E5E2DC] hover:border-[#223631]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="w-4 h-4 text-[#1C1C1C]/45 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder='Search pipe, tank, or 2", 3"...'
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-[#E5E2DC] rounded-lg focus:outline-none focus:border-[#223631]"
          />
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-20 bg-white border border-[#E5E2DC] rounded-xl">
          <p className="text-[#1C1C1C]/65">No fittings match your search.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product, idx) => {
            const activeIdx = selectedVariants[product.id] ?? 0;
            const activeVariant = product.variants[activeIdx];
            const isTank = product.category === "Water Tanks";

            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="group bg-white border border-[#E5E2DC] rounded-xl overflow-hidden flex flex-col justify-between hover:border-[#223631] hover:shadow-md transition-all"
              >
                {/* Visual Header */}
                <div className="h-36 bg-[#223631]/5 relative flex items-center justify-center border-b border-[#E5E2DC]">
                  {isTank ? (
                    <Droplets className="w-10 h-10 text-[#223631]/35 group-hover:scale-110 transition-transform duration-300" />
                  ) : (
                    <Wrench className="w-10 h-10 text-[#223631]/35 group-hover:scale-110 transition-transform duration-300" />
                  )}
                  {product.tag && (
                    <span className="absolute top-3 left-3 text-[10px] font-semibold uppercase tracking-wider bg-[#8C0A09] text-white px-2.5 py-1 rounded-full">
                      {product.tag}
                    </span>
                  )}
                  <span className="absolute bottom-3 right-3 text-[11px] font-medium bg-white/90 text-[#223631] px-2.5 py-1 rounded-md border border-[#E5E2DC]">
                    {product.category}
                  </span>
                </div>

                {/* Content */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h2 className="font-serif text-lg font-bold text-[#223631]">
                      {product.name}
                    </h2>
                    <p className="text-xs text-[#1C1C1C]/65 mt-1">{product.brand}</p>

                    {/* Size / Price Selector */}
                    <div className="mt-4">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#1C1C1C]/60 mb-2">
                        {isTank ? "Select Capacity" : "Select Size / Diameter"}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {product.variants.map((v, vIdx) => (
                          <button
                            key={v.size}
                            onClick={() => handleSelectVariant(product.id, vIdx)}
                            className={`px-3 py-1 text-xs font-medium rounded-md border transition-colors ${
                              activeIdx === vIdx
                                ? "bg-[#223631] text-white border-[#223631]"
                                : "bg-[#F9F8F6] text-[#1C1C1C] border-[#E5E2DC] hover:border-[#223631]"
                            }`}
                          >
                            {v.size}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Price & Actions */}
                  <div className="mt-5 pt-4 border-t border-[#E5E2DC]">
                    <div className="flex items-baseline justify-between mb-3">
                      <span className="text-xl font-bold text-[#223631]">
                        ₹{activeVariant.price}
                        <span className="text-xs font-normal text-[#1C1C1C]/60">
                          {" "}
                          / {product.unit}
                        </span>
                      </span>
                      <span
                        className={`text-[11px] font-medium ${
                          activeVariant.inStock ? "text-emerald-700" : "text-red-600"
                        }`}
                      >
                        {activeVariant.inStock ? "In Stock" : "Out of Stock"}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        disabled={!activeVariant.inStock}
                        onClick={() =>
                          alert(
                            `Added "${product.name} (${activeVariant.size})"`
                          )
                        }
                        className="inline-flex items-center justify-center gap-1.5 bg-[#223631] hover:bg-[#182723] disabled:opacity-50 text-white text-xs font-medium py-2.5 px-3 rounded-md transition-colors"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        Add to Cart
                      </button>
                      <button
                        onClick={() => handleWhatsAppInquiry(product, activeVariant)}
                        className="inline-flex items-center justify-center gap-1.5 bg-[#8C0A09] hover:bg-[#700807] text-white text-xs font-medium py-2.5 px-3 rounded-md transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        WhatsApp
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}