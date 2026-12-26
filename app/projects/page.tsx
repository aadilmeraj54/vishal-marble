"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, ArrowUpRight, Layers } from "lucide-react";
import Link from "next/link";

const projects = [
  {
    id: "p1",
    title: "Luxury Residence Flooring",
    category: "Residential",
    material: "Italian Statuario Marble",
    location: "City Centre",
    area: "3,200 sq. ft.",
  },
  {
    id: "p2",
    title: "Boutique Hotel Lobby",
    category: "Commercial",
    material: "Makrana White & Absolute Black Granite",
    location: "Station Road",
    area: "5,400 sq. ft.",
  },
  {
    id: "p3",
    title: "Modern Villa Interiors",
    category: "Residential",
    material: "Carrara Vitrified Tiles (2×4 ft)",
    location: "New Colony",
    area: "2,100 sq. ft.",
  },
  {
    id: "p4",
    title: "Commercial Complex Plumbing",
    category: "Plumbing & Borewell",
    material: "CPVC SDR 11 & Borewell Column Pipes",
    location: "Industrial Area",
    area: "Full Supply",
  },
];

const filters = ["All", "Residential", "Commercial", "Plumbing & Borewell"] as const;

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]>("All");

  const filtered =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="mb-10">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8C0A09]">
          Our Portfolio
        </p>
        <h1 className="font-serif text-4xl font-bold text-[#223631] mt-2">
          Featured Projects Gallery
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#1C1C1C]/75 max-w-2xl">
          A showcase of residential, commercial, and borewell supply projects
          delivered with Vishal Marble materials.
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-10">
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              activeFilter === filter
                ? "bg-[#8C0A09] text-white"
                : "bg-white text-[#223631] border border-[#E5E2DC] hover:border-[#223631]"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((project, idx) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: idx * 0.08 }}
            className="group bg-white border border-[#E5E2DC] rounded-2xl overflow-hidden hover:border-[#223631] hover:shadow-md transition-all"
          >
            <div className="h-52 bg-[#223631]/5 border-b border-[#E5E2DC] flex items-center justify-center relative">
              <Layers className="w-12 h-12 text-[#223631]/25 group-hover:scale-110 transition-transform duration-300" />
              <span className="absolute top-4 left-4 text-[11px] font-semibold uppercase tracking-wider bg-[#223631] text-white px-3 py-1 rounded-full">
                {project.category}
              </span>
            </div>

            <div className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-serif text-2xl font-bold text-[#223631]">
                    {project.title}
                  </h2>
                  <p className="text-sm text-[#1C1C1C]/70 mt-1">
                    {project.material}
                  </p>
                </div>
                <span className="text-xs font-semibold text-[#8C0A09] bg-[#8C0A09]/10 px-3 py-1 rounded-full shrink-0">
                  {project.area}
                </span>
              </div>

              <div className="mt-5 pt-4 border-t border-[#E5E2DC] flex items-center justify-between text-xs text-[#1C1C1C]/65">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#8C0A09]" />
                  {project.location}
                </span>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1 font-semibold text-[#223631] hover:text-[#8C0A09] transition-colors"
                >
                  Request Similar Quote <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}