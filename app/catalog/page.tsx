"use client";


import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Calculator,
  Layers,
  MessageCircle,
  ShieldCheck,
  ShoppingBag,
  Wrench,
} from "lucide-react";
import { useCart } from "@/components/CartContext";

const collections = [
  {
    title: "Marble Collection",
    subtitle: "Italian Statuario, Makrana, Carrara & natural slabs",
    meta: "₹100 / sq. ft.",
    href: "/catalog?category=Marble",
    badge: "Stone",
  },
  {
    title: "Granite Collection",
    subtitle: "Absolute Black, Black Galaxy, Flamed & counter slabs",
    meta: "₹100 / sq. ft.",
    href: "/catalog?category=Granite",
    badge: "Stone",
  },
  {
    title: "Boring & Plumbing Fittings",
    subtitle: "CPVC, PVC/UPVC pipes, valves, tanks & borewell gear",
    meta: "102+ items",
    href: "/boring-fittings",
    badge: "Plumbing",
  },
];

export default function HomePage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  const { openCart, totalItems } = useCart();

  return (
    <main className="min-h-screen bg-[#F9F8F6] text-[#223631]">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#223631] px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="max-w-3xl"
          >
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E6C7C6]">
              Stone &bull; Tiles &bull; Plumbing
            </p>
            <h1 className="mt-4 font-serif text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Vishal Marble &amp; Architectural Surfaces
            </h1>
            <p className="mt-5 text-base leading-relaxed text-white/85 sm:text-lg">
              Premium marble and granite slabs alongside complete boring and plumbing fittings—unified in one quote cart with instant WhatsApp ordering.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/catalog"
                className="inline-flex items-center gap-2 rounded-lg bg-[#8C0A09] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#700807]"
              >
                Explore Full Catalog
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/calculator"
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                <Calculator className="h-4 w-4" />
                Area Calculator
              </Link>
              <button
                type="button"
                onClick={openCart}
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <ShoppingBag className="h-4 w-4" />
                Quote Cart ({mounted ? totalItems : 0})
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Shop by Category Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#8C0A09]">
              Shop by Category
            </p>
            <h2 className="mt-1 font-serif text-3xl font-bold text-[#223631]">
              Direct Department Access
            </h2>
          </div>
          <Link
            href="/catalog"
            className="text-sm font-semibold text-[#8C0A09] hover:underline"
          >
            View all products &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {collections.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
            >
              <Link
                href={item.href}
                className="group flex h-full flex-col justify-between rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-[#223631]/40 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F9F8F6] px-3 py-1 text-xs font-semibold text-[#223631]">
                      {item.badge === "Plumbing" ? (
                        <Wrench className="h-3.5 w-3.5 text-[#8C0A09]" />
                      ) : (
                        <Layers className="h-3.5 w-3.5 text-[#8C0A09]" />
                      )}
                      {item.badge}
                    </span>
                    <span className="text-xs font-bold text-[#8C0A09]">
                      {item.meta}
                    </span>
                  </div>

                  <h3 className="mt-5 font-serif text-2xl font-bold text-[#223631] group-hover:text-[#8C0A09]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-gray-600">{item.subtitle}</p>
                </div>

                <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-[#223631]">
                  <span>Open Section</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Quick Services & Inquiry Strip */}
      <section className="border-t border-gray-200 bg-white px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-xl border border-gray-100 bg-[#F9F8F6] p-6">
            <ShieldCheck className="h-6 w-6 text-[#8C0A09]" />
            <h3 className="mt-3 font-bold text-[#223631]">Standardized Stone Rates</h3>
            <p className="mt-1 text-sm text-gray-600">
              Transparent ₹100 / sq. ft. pricing across featured marble and granite selections with live area math.
            </p>
          </div>

          <Link
            href="/services"
            className="rounded-xl border border-gray-100 bg-[#F9F8F6] p-6 transition hover:border-[#223631]/40"
          >
            <Wrench className="h-6 w-6 text-[#8C0A09]" />
            <h3 className="mt-3 font-bold text-[#223631]">Laying &amp; Polishing</h3>
            <p className="mt-1 text-sm text-gray-600">
              Book site measurements, precision cutting, installation, and mirror polishing.
            </p>
          </Link>

          <Link
            href="/contact"
            className="rounded-xl border border-gray-100 bg-[#F9F8F6] p-6 transition hover:border-[#223631]/40"
          >
            <MessageCircle className="h-6 w-6 text-[#8C0A09]" />
            <h3 className="mt-3 font-bold text-[#223631]">Showroom &amp; WhatsApp Quotes</h3>
            <p className="mt-1 text-sm text-gray-600">
              Combine stones and fittings into one cart and send your estimate directly to Vishal Marble.
            </p>
          </Link>
        </div>
      </section>
    </main>
  );
}