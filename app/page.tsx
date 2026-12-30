"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Calculator, ShieldCheck, Truck, Layers, Wrench } from "lucide-react";

const collections = [
  {
    title: "Imported Italian Marble",
    desc: "Hand-selected slabs with natural veining for luxury floors and feature walls.",
    href: "/catalog",
    tag: "Premium",
  },
  {
    title: "Granite & Vitrified Tiles",
    desc: "High-durability polished and flamed granites plus modern large-format tiles.",
    href: "/catalog",
    tag: "Best Seller",
  },
  {
    title: "Boring & Plumbing Fittings",
    desc: "CPVC, PVC/UPVC pipes, borewell accessories, valves, and water storage tanks.",
    href: "/boring-fittings",
    tag: "Essential",
  },
];

const features = [
  {
    icon: ShieldCheck,
    title: "Quarry-Direct Quality",
    desc: "Every marble slab and tile lot is inspected for thickness, polish, and finish.",
  },
  {
    icon: Truck,
    title: "Safe Site Delivery",
    desc: "Careful loading and doorstep delivery across the city for residential & commercial sites.",
  },
  {
    icon: Calculator,
    title: "Smart Area Estimator",
    desc: "Calculate exact square footage with wastage buffer and send your quote via WhatsApp.",
  },
  {
    icon: Wrench,
    title: "Complete Plumbing Supply",
    desc: "One-stop showroom for stone flooring, sanitaryware, and borewell fittings.",
  },
];

export default function HomePage() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative bg-[#223631] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.25em] text-[#E5E2DC] border border-white/20 px-4 py-1.5 rounded-full mb-6">
              Stone • Tiles • Plumbing Showroom
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-white">
              Timeless Natural Stone for{" "}
              <span className="text-[#E5E2DC] italic">Iconic Spaces</span>
            </h1>
            <p className="mt-6 text-base sm:text-lg text-[#E5E2DC]/85 leading-relaxed max-w-2xl">
              Discover curated Italian &amp; Indian marbles, granites, vitrified tiles,
              and complete boring &amp; plumbing fittings—backed by transparent pricing
              and expert consultation.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/catalog"
                className="inline-flex items-center gap-2 bg-[#8C0A09] hover:bg-[#700807] text-white font-medium px-6 py-3.5 rounded-md transition-colors"
              >
                Explore Catalog
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/calculator"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/25 font-medium px-6 py-3.5 rounded-md transition-colors"
              >
                <Calculator className="w-4 h-4" />
                Area &amp; Cost Calculator
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8C0A09]">
              Our Collections
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#223631] mt-2">
              Crafted for Every Room &amp; Project
            </h2>
          </div>
          <Link
            href="/catalog"
            className="text-sm font-semibold text-[#223631] hover:text-[#8C0A09] inline-flex items-center gap-1 transition-colors"
          >
            View All Products <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {collections.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group bg-white border border-[#E5E2DC] rounded-xl p-8 flex flex-col justify-between hover:border-[#223631] hover:shadow-md transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#223631]/10 text-[#223631]">
                    <Layers className="w-5 h-5" />
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#8C0A09] bg-[#8C0A09]/10 px-3 py-1 rounded-full">
                    {item.tag}
                  </span>
                </div>
                <h3 className="font-serif text-2xl font-bold text-[#223631] group-hover:text-[#8C0A09] transition-colors">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm text-[#1C1C1C]/75 leading-relaxed">
                  {item.desc}
                </p>
              </div>
              <Link
                href={item.href}
                className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-[#223631] group-hover:text-[#8C0A09] transition-colors"
              >
                Browse Section <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          ))}
        </div>
      
{/* Row 2: 4 Cards (Idols & Decor, Sanitaryware, Wall Tiles, Floor Tiles) */}
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
  <a href="/idols-decor" className="group bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
    <div>
      <div className="flex items-center justify-between mb-5">
        <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center text-[#223631]">✦</div>
        <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase bg-amber-100 text-amber-800">ARTISAN</span>
      </div>
      <h3 className="font-serif text-xl font-bold text-[#223631]">Idols &amp; Decor</h3>
      <p className="text-sm text-gray-600 mt-2 leading-relaxed">Hand-carved Hindu idols, marble plates, thalis, and sacred home temple decor.</p>
    </div>
    <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#8C0A09] group-hover:translate-x-1 transition-transform">Browse Section →</div>
  </a>
  <a href="/sanitaryware" className="group bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
    <div>
      <div className="flex items-center justify-between mb-5">
        <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center text-[#223631]">💧</div>
        <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase bg-sky-100 text-sky-800">BATHROOM</span>
      </div>
      <h3 className="font-serif text-xl font-bold text-[#223631]">Sanitaryware</h3>
      <p className="text-sm text-gray-600 mt-2 leading-relaxed">Premium wash basins, western commodes, showers, faucets, and fittings.</p>
    </div>
    <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#8C0A09] group-hover:translate-x-1 transition-transform">Browse Section →</div>
  </a>
  <a href="/wall-tiles" className="group bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
    <div>
      <div className="flex items-center justify-between mb-5">
        <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center text-[#223631]">▦</div>
        <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase bg-yellow-100 text-yellow-800">SURFACES</span>
      </div>
      <h3 className="font-serif text-xl font-bold text-[#223631]">Wall Tiles</h3>
      <p className="text-sm text-gray-600 mt-2 leading-relaxed">Bathroom, kitchen backsplash, 3D elevation, and feature wall tiles.</p>
    </div>
    <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#8C0A09] group-hover:translate-x-1 transition-transform">Browse Section →</div>
  </a>
  <a href="/floor-tiles" className="group bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
    <div>
      <div className="flex items-center justify-between mb-5">
        <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center text-[#223631]">▤</div>
        <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase bg-blue-100 text-blue-800">FLOORING</span>
      </div>
      <h3 className="font-serif text-xl font-bold text-[#223631]">Floor Tiles</h3>
      <p className="text-sm text-gray-600 mt-2 leading-relaxed">GVT, double-charge vitrified, wooden plank, and heavy-duty parking tiles.</p>
    </div>
    <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#8C0A09] group-hover:translate-x-1 transition-transform">Browse Section →</div>
  </a>
</div>
</section>

      {/* Why Choose Vishal Marble */}
      <section className="bg-white border-y border-[#E5E2DC] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8C0A09]">
              Why Vishal Marble
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#223631] mt-2">
              Trusted by Homeowners, Architects &amp; Builders
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feat, idx) => (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="text-center sm:text-left"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-[#223631] text-white mb-4">
                  <feat.icon className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-base text-[#223631]">{feat.title}</h3>
                <p className="mt-2 text-sm text-[#1C1C1C]/70 leading-relaxed">
                  {feat.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-[#223631] text-white rounded-2xl p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="font-serif text-3xl font-bold">
              Planning a Renovation or New Build?
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#E5E2DC]/85">
              Estimate your total stone requirement in seconds or book an on-site
              measurement with our team.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 shrink-0">
            <Link
              href="/services"
              className="bg-[#8C0A09] hover:bg-[#700807] text-white font-medium px-6 py-3 rounded-md transition-colors"
            >
              Book Consultation
            </Link>
            <Link
              href="/contact"
              className="bg-white/10 hover:bg-white/20 text-white border border-white/25 font-medium px-6 py-3 rounded-md transition-colors"
            >
              Contact Showroom
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}