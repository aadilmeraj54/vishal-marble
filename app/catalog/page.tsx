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
  // 10 MARBLE PRODUCTS (₹100 / sq. ft.)
  { id: "m1", name: "Italian Statuario Marble", category: "Marble", finish: "High Gloss Polish", thickness: "18 mm", price: 100, unit: "sq. ft.", inStock: true, tag: "Premium" },
  { id: "m2", name: "Makrana White Marble", category: "Marble", finish: "Mirror Polish", thickness: "16 mm", price: 100, unit: "sq. ft.", inStock: true },
  { id: "m3", name: "Carrara White Marble", category: "Marble", finish: "Honed", thickness: "18 mm", price: 100, unit: "sq. ft.", inStock: true },
  { id: "m4", name: "Botticino Classic Marble", category: "Marble", finish: "Polished", thickness: "18 mm", price: 100, unit: "sq. ft.", inStock: true },
  { id: "m5", name: "Green Forest Marble", category: "Marble", finish: "Polished", thickness: "16 mm", price: 100, unit: "sq. ft.", inStock: true },
  { id: "m6", name: "Rainforest Brown Marble", category: "Marble", finish: "Matte", thickness: "18 mm", price: 100, unit: "sq. ft.", inStock: true },
  { id: "m7", name: "Katni Beige Marble", category: "Marble", finish: "Polished", thickness: "16 mm", price: 100, unit: "sq. ft.", inStock: true },
  { id: "m8", name: "Agaria White Marble", category: "Marble", finish: "Polished", thickness: "16 mm", price: 100, unit: "sq. ft.", inStock: true },
  { id: "m9", name: "Jaisalmer Yellow Marble", category: "Marble", finish: "Polished", thickness: "16 mm", price: 100, unit: "sq. ft.", inStock: true },
  { id: "m10", name: "Morwad White Marble", category: "Marble", finish: "Polished", thickness: "18 mm", price: 100, unit: "sq. ft.", inStock: true },

  // 7 GRANITE PRODUCTS (₹100 / sq. ft.)
  { id: "g1", name: "Absolute Black Granite", category: "Granite", finish: "Polished", thickness: "18 mm", price: 100, unit: "sq. ft.", inStock: true },
  { id: "g2", name: "Rajasthan Flamed Granite", category: "Granite", finish: "Flamed / Anti-Skid", thickness: "20 mm", price: 100, unit: "sq. ft.", inStock: true },
  { id: "g3", name: "Black Galaxy Granite", category: "Granite", finish: "Polished", thickness: "18 mm", price: 100, unit: "sq. ft.", inStock: true },
  { id: "g4", name: "Tan Brown Granite", category: "Granite", finish: "Polished", thickness: "18 mm", price: 100, unit: "sq. ft.", inStock: true },
  { id: "g5", name: "Steel Grey Granite", category: "Granite", finish: "Leather", thickness: "18 mm", price: 100, unit: "sq. ft.", inStock: true },
  { id: "g6", name: "Kashmir White Granite", category: "Granite", finish: "Polished", thickness: "18 mm", price: 100, unit: "sq. ft.", inStock: true },
  { id: "g7", name: "Lakha Red Granite", category: "Granite", finish: "Polished", thickness: "18 mm", price: 100, unit: "sq. ft.", inStock: true },

  // TILES & SANITARYWARE
  { id: "t1", name: "Statuario Vitrified Tile", category: "Tiles", finish: "Glossy", thickness: "9 mm", price: 85, unit: "sq. ft.", inStock: true },
  { id: "s1", name: "Designer Wall-Hung Basin", category: "Sanitaryware", finish: "Ceramic White", thickness: "Standard", price: 3200, unit: "piece", inStock: true },
];

const categories = ["All", "Marble", "Granite", "Tiles", "Sanitaryware"] as const;

export default function CatalogPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [areas, setAreas] = useState<Record<string, number>>({});
  const { items, addItem, updateQty } = useCart();

  const getQty = (product: Product) => {
    const val = areas[product.id];
    return val !== undefined && val > 0 ? val : 1;
  };

  const handleQtyChange = (id: string, raw: string) => {
    const parsed = parseFloat(raw);
    setAreas((prev) => ({
      ...prev,
      [id]: Number.isNaN(parsed) || parsed < 0 ? 0 : parsed,
    }));
  };

  const handleAddToCart = (product: Product) => {
    const qtyToAdd = getQty(product);
    if (qtyToAdd <= 0) return;

    const existing = items.find((i) => i.id === product.id && !i.variant);
    if (existing) {
      updateQty(product.id, existing.quantity + qtyToAdd);
    } else {
      addItem({
        id: product.id,
        name: product.name,
        price: product.price,
        unit: product.unit,
        category: product.category,
      });
      if (qtyToAdd > 1) {
        setTimeout(() => {
          updateQty(product.id, qtyToAdd);
        }, 0);
      }
    }
  };

  const filteredProducts = useMemo(() => {
    return sampleProducts.filter((product) => {
      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;
      const matchesSearch =
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.finish.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const handleWhatsApp = (product: Product) => {
    const qty = getQty(product);
    const total = qty * product.price;
    const text = encodeURIComponent(
      `Hello Vishal Marble, I would like a quote for:\n- ${product.name} (${product.category})\n- Rate: ₹${product.price} / ${product.unit}\n- Required: ${qty} ${product.unit}\n- Estimated Total: ₹${total.toLocaleString("en-IN")}`
    );
    window.open(`https://wa.me/919999999999?text=${text}`, "_blank");
  };

  return (
    <main className="min-h-screen bg-[#F9F8F6] px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-widest text-[#8C0A09]">
            Inventory Showcase
          </p>
          <h1 className="mt-2 font-serif text-3xl font-bold text-[#223631] sm:text-4xl">
            Stone &amp; Tile Catalog
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-gray-600 sm:text-base">
            Enter your required square feet on any marble or granite card to calculate the estimated cost instantly.
          </p>
        </div>

        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  selectedCategory === cat
                    ? "bg-[#8C0A09] text-white shadow-sm"
                    : "border border-gray-300 bg-white text-gray-700 hover:border-[#223631] hover:text-[#223631]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search stone or finish..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-full border border-gray-300 bg-white py-2 pl-9 pr-4 text-sm text-gray-900 focus:border-[#223631] focus:outline-none focus:ring-1 focus:ring-[#223631]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product, index) => {
            const qty = getQty(product);
            const totalCost = qty * product.price;

            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.03 }}
                className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md"
              >
                <div className="relative flex aspect-[4/3] items-center justify-center bg-[#F3F2EE]">
                  <Layers className="h-12 w-12 text-gray-400" />
                  <span className="absolute bottom-3 right-3 rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#223631] shadow-sm">
                    {product.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="text-lg font-bold text-[#223631]">
                      {product.name}
                    </h3>
                    <p className="mt-1 text-xs text-gray-500">
                      {product.finish} &bull; {product.thickness}
                    </p>
                  </div>

                  <div className="mt-4">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="text-xl font-bold text-[#223631]">
                        ₹{product.price}
                        <span className="text-xs font-normal text-gray-500">
                          {" "}
                          / {product.unit}
                        </span>
                      </span>
                      <span className="text-xs font-semibold text-emerald-700">
                        {product.inStock ? "In Stock" : "Out of Stock"}
                      </span>
                    </div>

                    {/* Interactive Sq. Ft. / Qty Price Calculator */}
                    <div className="mb-3 rounded-xl border border-gray-200 bg-[#F9F8F6] p-3">
                      <div className="flex items-center justify-between gap-2">
                        <label
                          htmlFor={`qty-${product.id}`}
                          className="text-xs font-semibold text-gray-700"
                        >
                          Enter {product.unit}:
                        </label>
                        <input
                          id={`qty-${product.id}`}
                          type="number"
                          min={0}
                          value={areas[product.id] ?? 1}
                          onChange={(e) =>
                            handleQtyChange(product.id, e.target.value)
                          }
                          className="w-24 rounded-lg border border-gray-300 bg-white px-2.5 py-1 text-right text-sm font-bold text-[#223631] focus:border-[#223631] focus:outline-none focus:ring-1 focus:ring-[#223631]"
                        />
                      </div>
                      <div className="mt-2 flex items-center justify-between border-t border-gray-200 pt-2 text-xs">
                        <span className="font-medium text-gray-600">
                          Total Estimate:
                        </span>
                        <span className="text-sm font-bold text-[#8C0A09]">
                          ₹{totalCost.toLocaleString("en-IN")}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => handleAddToCart(product)}
                        className="flex items-center justify-center gap-1.5 rounded-lg bg-[#223631] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#192824]"
                      >
                        <ShoppingBag className="h-3.5 w-3.5" />
                        Add to Cart
                      </button>
                      <button
                        onClick={() => handleWhatsApp(product)}
                        className="flex items-center justify-center gap-1.5 rounded-lg bg-[#8C0A09] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#700807]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        WhatsApp
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
