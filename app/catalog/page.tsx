"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Search, ShoppingBag, MessageCircle, Layers } from "lucide-react";
import { useCart } from "@/components/CartContext";

type Product = {
  id: string;
  name: string;
  category: "Marble" | "Granite" | "Tiles" | "Sanitaryware";
  finish: string;
  thickness: string;
  price: number;
  unit: string;
  inStock: boolean;
  tag?: string;
};

const sampleProducts: Product[] = [
  {
    id: "m1",
    name: "Italian Statuario Marble",
    category: "Marble",
    finish: "High Gloss Polish",
    thickness: "18 mm",
    price: 420,
    unit: "sq. ft.",
    inStock: true,
    tag: "Premium",
  },
  {
    id: "m2",
    name: "Makrana White Marble",
    category: "Marble",
    finish: "Mirror Polish",
    thickness: "16 mm",
    price: 165,
    unit: "sq. ft.",
    inStock: true,
    tag: "Best Seller",
  },
  {
    id: "g1",
    name: "Absolute Black Granite",
    category: "Granite",
    finish: "Polished",
    thickness: "18 mm",
    price: 145,
    unit: "sq. ft.",
    inStock: true,
  },
  {
    id: "g2",
    name: "Rajasthan Flamed Granite",
    category: "Granite",
    finish: "Flamed / Anti-Skid",
    thickness: "20 mm",
    price: 110,
    unit: "sq. ft.",
    inStock: true,
  },
  {
    id: "t1",
    name: "Carrara Vitrified Tile (2×4 ft)",
    category: "Tiles",
    finish: "Glossy Carving",
    thickness: "9 mm",
    price: 68,
    unit: "sq. ft.",
    inStock: true,
    tag: "New",
  },
  {
    id: "t2",
    name: "Matte Concrete Floor Tile",
    category: "Tiles",
    finish: "Matte",
    thickness: "10 mm",
    price: 55,
    unit: "sq. ft.",
    inStock: true,
  },
  {
    id: "s1",
    name: "Wall-Hung Rimless WC",
    category: "Sanitaryware",
    finish: "Ceramic White",
    thickness: "Standard",
    price: 8900,
    unit: "unit",
    inStock: true,
  },
  {
    id: "s2",
    name: "Designer Table-Top Basin",
    category: "Sanitaryware",
    finish: "Matte Alabaster",
    thickness: "Standard",
    price: 4200,
    unit: "unit",
    inStock: true,
  },
];

const categories = ["All", "Marble", "Granite", "Tiles", "Sanitaryware"] as const;

export default function CatalogPage() {
  const { addItem } = useCart();
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof categories)[number]>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = useMemo(() => {
    return sampleProducts.filter((item) => {
      const matchesCategory =
        selectedCategory === "All" || item.category === selectedCategory;
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.finish.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const handleWhatsAppInquiry = (product: Product) => {
    const message = encodeURIComponent(
      `Hello Vishal Marble, I'm interested in *${product.name}* (₹${product.price}/${product.unit}, ${product.finish}). Please share availability and best price.`
    );
    window.open(`https://wa.me/91XXXXXXXXXX?text=${message}`, "_blank");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      {/* Page Header */}
      <div className="mb-10">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8C0A09]">
          Inventory Showcase
        </p>
        <h1 className="font-serif text-4xl font-bold text-[#223631] mt-2">
          Stone &amp; Tile Catalog
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#1C1C1C]/75 max-w-2xl">
          Browse our curated selection of imported marbles, Indian granites,
          large-format vitrified tiles, and sanitaryware.
        </p>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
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

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-[#1C1C1C]/45 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search stone or finish..."
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-[#E5E2DC] rounded-lg focus:outline-none focus:border-[#223631]"
          />
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-20 bg-white border border-[#E5E2DC] rounded-xl">
          <p className="text-[#1C1C1C]/65">No products match your search.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="group bg-white border border-[#E5E2DC] rounded-xl overflow-hidden flex flex-col justify-between hover:border-[#223631] hover:shadow-md transition-all"
            >
              {/* Placeholder Stone Visual */}
              <div className="h-44 bg-[#223631]/5 relative flex items-center justify-center border-b border-[#E5E2DC]">
                <Layers className="w-10 h-10 text-[#223631]/30 group-hover:scale-110 transition-transform duration-300" />
                {product.tag && (
                  <span className="absolute top-3 left-3 text-[10px] font-semibold uppercase tracking-wider bg-[#8C0A09] text-white px-2.5 py-1 rounded-full">
                    {product.tag}
                  </span>
                )}
                <span className="absolute bottom-3 right-3 text-[11px] font-medium bg-white/90 text-[#223631] px-2.5 py-1 rounded-md border border-[#E5E2DC]">
                  {product.category}
                </span>
              </div>

              {/* Details */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h2 className="font-serif text-lg font-bold text-[#223631] leading-snug">
                    {product.name}
                  </h2>
                  <p className="text-xs text-[#1C1C1C]/65 mt-1.5">
                    {product.finish} • {product.thickness}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#E5E2DC]">
                  <div className="flex items-baseline justify-between mb-3">
                    <span className="text-xl font-bold text-[#223631]">
                      ₹{product.price}
                      <span className="text-xs font-normal text-[#1C1C1C]/60">
                        {" "}
                        / {product.unit}
                      </span>
                    </span>
                    <span className="text-[11px] font-medium text-emerald-700">
                      In Stock
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() =>
                        addItem({
                          id: product.id,
                          name: product.name,
                          category: product.category,
                          price: product.price,
                          unit: product.unit,
                        })
                      }
                      className="inline-flex items-center justify-center gap-1.5 bg-[#223631] hover:bg-[#182723] text-white text-xs font-medium py-2.5 px-3 rounded-md transition-colors"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      Add to Cart
                    </button>
                    <button
                      onClick={() => handleWhatsAppInquiry(product)}
                      className="inline-flex items-center justify-center gap-1.5 bg-[#8C0A09] hover:bg-[#700807] text-white text-xs font-medium py-2.5 px-3 rounded-md transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      WhatsApp
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}