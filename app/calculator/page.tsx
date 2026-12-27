"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Calculator, MessageCircle, RotateCcw, Layers } from "lucide-react";

const materialPresets = [
  { name: "Italian Statuario Marble", price: 420, coveragePerUnit: 16, unitLabel: "slabs" },
  { name: "Makrana White Marble", price: 165, coveragePerUnit: 15, unitLabel: "slabs" },
  { name: "Absolute Black Granite", price: 145, coveragePerUnit: 18, unitLabel: "slabs" },
  { name: "Carrara Vitrified Tile (2×4 ft)", price: 68, coveragePerUnit: 16, unitLabel: "boxes" },
  { name: "Matte Concrete Floor Tile", price: 55, coveragePerUnit: 16, unitLabel: "boxes" },
  { name: "Custom Rate", price: 100, coveragePerUnit: 16, unitLabel: "boxes/slabs" },
];

export default function CalculatorPage() {
  const [length, setLength] = useState<string>("12");
  const [width, setWidth] = useState<string>("10");
  const [wastage, setWastage] = useState<number>(10);
  const [selectedPresetIdx, setSelectedPresetIdx] = useState<number>(0);
  const [customRate, setCustomRate] = useState<string>("100");

  const activePreset = materialPresets[selectedPresetIdx];
  const pricePerSqFt =
    activePreset.name === "Custom Rate"
      ? Number(customRate) || 0
      : activePreset.price;

  const calculation = useMemo(() => {
    const l = Math.max(0, Number(length) || 0);
    const w = Math.max(0, Number(width) || 0);
    const baseArea = l * w;
    const wastageArea = baseArea * (wastage / 100);
    const totalArea = baseArea + wastageArea;
    const estimatedUnits =
      totalArea > 0 ? Math.ceil(totalArea / activePreset.coveragePerUnit) : 0;
    const estimatedCost = totalArea * pricePerSqFt;

    return {
      baseArea,
      wastageArea,
      totalArea,
      estimatedUnits,
      estimatedCost,
    };
  }, [length, width, wastage, pricePerSqFt, activePreset.coveragePerUnit]);

  const handleReset = () => {
    setLength("12");
    setWidth("10");
    setWastage(10);
    setSelectedPresetIdx(0);
    setCustomRate("100");
  };

  const handleSendWhatsApp = () => {
    const message = encodeURIComponent(
      `Hello Vishal Marble, I calculated an estimate on your website:\n` +
        `• Material: *${activePreset.name}* (₹${pricePerSqFt}/sq. ft.)\n` +
        `• Room Size: ${length || 0} ft × ${width || 0} ft (${calculation.baseArea.toFixed(1)} sq. ft.)\n` +
        `• With ${wastage}% Wastage: *${calculation.totalArea.toFixed(1)} sq. ft.*\n` +
        `• Approx. Quantity: ${calculation.estimatedUnits} ${activePreset.unitLabel}\n` +
        `• Estimated Total: *₹${Math.round(calculation.estimatedCost).toLocaleString("en-IN")}*\n\n` +
        `Please confirm availability and best showroom price.`
    );
    window.open(`https://wa.me/918409949407?text=${message}`, "_blank");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      {/* Header */}
      <div className="mb-10">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8C0A09]">
          Smart Estimator
        </p>
        <h1 className="font-serif text-4xl font-bold text-[#223631] mt-2">
          Area &amp; Cost Calculator
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#1C1C1C]/75 max-w-2xl">
          Enter your room dimensions in feet to calculate exact square footage,
          wastage buffer, approximate box/slab count, and estimated material cost.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Input Form */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="lg:col-span-7 bg-white border border-[#E5E2DC] rounded-2xl p-6 sm:p-8 space-y-6"
        >
          <div className="flex items-center justify-between border-b border-[#E5E2DC] pb-4">
            <h2 className="font-serif text-xl font-bold text-[#223631] flex items-center gap-2">
              <Calculator className="w-5 h-5 text-[#8C0A09]" />
              Room &amp; Material Details
            </h2>
            <button
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1C1C1C]/65 hover:text-[#8C0A09] transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>

          {/* Room Dimensions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#223631] mb-2">
                Room Length (feet)
              </label>
              <input
                type="number"
                min="0"
                step="0.5"
                value={length}
                onChange={(e) => setLength(e.target.value)}
                placeholder="e.g. 12"
                className="w-full px-4 py-3 text-base bg-[#F9F8F6] border border-[#E5E2DC] rounded-lg focus:outline-none focus:border-[#223631]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#223631] mb-2">
                Room Width (feet)
              </label>
              <input
                type="number"
                min="0"
                step="0.5"
                value={width}
                onChange={(e) => setWidth(e.target.value)}
                placeholder="e.g. 10"
                className="w-full px-4 py-3 text-base bg-[#F9F8F6] border border-[#E5E2DC] rounded-lg focus:outline-none focus:border-[#223631]"
              />
            </div>
          </div>

          {/* Material Selection */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#223631] mb-2">
              Select Material
            </label>
            <div className="relative">
              <select
                value={selectedPresetIdx}
                onChange={(e) => setSelectedPresetIdx(Number(e.target.value))}
                className="w-full px-4 py-3 text-sm bg-[#F9F8F6] border border-[#E5E2DC] rounded-lg focus:outline-none focus:border-[#223631]"
              >
                {materialPresets.map((preset, idx) => (
                  <option key={preset.name} value={idx}>
                    {preset.name}{" "}
                    {preset.name !== "Custom Rate" ? `— ₹${preset.price}/sq. ft.` : ""}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Custom Rate Input */}
          {activePreset.name === "Custom Rate" && (
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#223631] mb-2">
                Custom Price (₹ per sq. ft.)
              </label>
              <input
                type="number"
                min="0"
                value={customRate}
                onChange={(e) => setCustomRate(e.target.value)}
                placeholder="Enter rate per sq. ft."
                className="w-full px-4 py-3 text-base bg-[#F9F8F6] border border-[#E5E2DC] rounded-lg focus:outline-none focus:border-[#223631]"
              />
            </div>
          )}

          {/* Wastage Buffer */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-[#223631]">
                Wastage Buffer (Cutting &amp; Fitting)
              </label>
              <span className="text-xs font-bold text-[#8C0A09]">{wastage}%</span>
            </div>
            <div className="flex gap-2">
              {[5, 10, 15, 20].map((val) => (
                <button
                  key={val}
                  onClick={() => setWastage(val)}
                  className={`flex-1 py-2 text-xs font-semibold rounded-md border transition-colors ${
                    wastage === val
                      ? "bg-[#223631] text-white border-[#223631]"
                      : "bg-[#F9F8F6] text-[#223631] border-[#E5E2DC] hover:border-[#223631]"
                  }`}
                >
                  {val}%
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right: Live Summary Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="lg:col-span-5 bg-[#223631] text-white rounded-2xl p-6 sm:p-8 shadow-md sticky top-28"
        >
          <div className="flex items-center gap-2 text-[#E5E2DC] text-xs font-semibold uppercase tracking-[0.2em] mb-4">
            <Layers className="w-4 h-4 text-[#8C0A09]" />
            Live Estimate Summary
          </div>

          <div className="space-y-4 text-sm border-b border-white/15 pb-6">
            <div className="flex justify-between">
              <span className="text-[#E5E2DC]/80">Base Floor Area</span>
              <span className="font-semibold">
                {calculation.baseArea.toFixed(1)} sq. ft.
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#E5E2DC]/80">Wastage (+{wastage}%)</span>
              <span className="font-semibold">
                {calculation.wastageArea.toFixed(1)} sq. ft.
              </span>
            </div>
            <div className="flex justify-between text-base pt-2 border-t border-white/10">
              <span className="text-[#E5E2DC]">Total Area Required</span>
              <span className="font-bold text-white">
                {calculation.totalArea.toFixed(1)} sq. ft.
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#E5E2DC]/80">
                Approx. {activePreset.unitLabel}
              </span>
              <span className="font-semibold">
                {calculation.estimatedUnits} {activePreset.unitLabel}
              </span>
            </div>
          </div>

          <div className="py-6">
            <p className="text-xs uppercase tracking-wider text-[#E5E2DC]/75">
              Estimated Material Cost
            </p>
            <p className="font-serif text-4xl font-bold text-white mt-1">
              ₹{Math.round(calculation.estimatedCost).toLocaleString("en-IN")}
            </p>
            <p className="text-[11px] text-[#E5E2DC]/65 mt-2">
              *Approximate estimate excluding laying, adhesive, and transport charges.
            </p>
          </div>

          <button
            onClick={handleSendWhatsApp}
            className="w-full inline-flex items-center justify-center gap-2 bg-[#8C0A09] hover:bg-[#700807] text-white font-semibold py-3.5 px-6 rounded-lg transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            Send Estimate on WhatsApp
          </button>
        </motion.div>
      </div>
    </div>
  );
}