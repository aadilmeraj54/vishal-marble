"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Ruler,
  Hammer,
  Droplets,
  Truck,
  CheckCircle2,
  MessageCircle,
  Calendar,
} from "lucide-react";

const services = [
  {
    icon: Ruler,
    title: "On-Site Measurement & Estimate",
    desc: "Our team visits your site to measure rooms accurately and prepare a material & cost breakdown.",
  },
  {
    icon: Hammer,
    title: "Marble & Tile Laying Support",
    desc: "Skilled contractor referrals for Italian marble laying, diamond polishing, and tile fixing.",
  },
  {
    icon: Droplets,
    title: "Plumbing & Borewell Guidance",
    desc: "Help selecting the right CPVC/UPVC pipe gauges, borewell column pipes, and tank capacity.",
  },
  {
    icon: Truck,
    title: "Safe Site Delivery",
    desc: "Careful loading and reliable transport for heavy marble slabs, tile boxes, and water tanks.",
  },
];

export default function ServicesPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [serviceType, setServiceType] = useState("On-Site Measurement & Estimate");
  const [preferredDate, setPreferredDate] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = encodeURIComponent(
      `Hello Vishal Marble, I would like to book a service:\n` +
        `• Name: *${name}*\n` +
        `• Phone: ${phone}\n` +
        `• Service: *${serviceType}*\n` +
        `• Preferred Date: ${preferredDate || "Flexible"}\n` +
        `• Site Address: ${address || "Not specified"}\n` +
        `• Notes: ${notes || "None"}`
    );
    window.open(`https://wa.me/918409949407?text=${message}`, "_blank");
    setSubmitted(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      {/* Header */}
      <div className="mb-12">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8C0A09]">
          End-to-End Support
        </p>
        <h1 className="font-serif text-4xl font-bold text-[#223631] mt-2">
          Services &amp; Site Consultation
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#1C1C1C]/75 max-w-2xl">
          From accurate room measurements to safe slab delivery and plumbing
          material planning, book our team for your project.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: Service Cards */}
        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {services.map((service, idx) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="bg-white border border-[#E5E2DC] rounded-xl p-6 hover:border-[#223631] transition-colors"
            >
              <div className="w-11 h-11 rounded-lg bg-[#223631] text-white flex items-center justify-center mb-4">
                <service.icon className="w-5 h-5" />
              </div>
              <h2 className="font-serif text-lg font-bold text-[#223631]">
                {service.title}
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-[#1C1C1C]/70 leading-relaxed">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Right: Booking Form */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.15 }}
          className="lg:col-span-6 bg-white border border-[#E5E2DC] rounded-2xl p-6 sm:p-8 shadow-sm"
        >
          <div className="flex items-center gap-2 mb-6 border-b border-[#E5E2DC] pb-4">
            <Calendar className="w-5 h-5 text-[#8C0A09]" />
            <h2 className="font-serif text-2xl font-bold text-[#223631]">
              Book a Consultation
            </h2>
          </div>

          {submitted && (
            <div className="mb-6 flex items-start gap-2.5 bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm p-4 rounded-lg">
              <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
              <p>
                Your request is ready in WhatsApp! Our showroom team will confirm
                your slot shortly.
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#223631] mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full px-4 py-2.5 text-sm bg-[#F9F8F6] border border-[#E5E2DC] rounded-lg focus:outline-none focus:border-[#223631]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#223631] mb-1.5">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  inputMode="numeric"
                  required
                  maxLength={10}
                  pattern="[0-9]{10}"
                  value={phone}
                  onChange={(e) => {
                    const digitsOnly = e.target.value.replace(/\D/g, "");
                    setPhone(digitsOnly);
                  }}
                  placeholder="10-digit mobile number"
                  className="w-full px-4 py-2.5 text-sm bg-[#F9F8F6] border border-[#E5E2DC] rounded-lg focus:outline-none focus:border-[#223631]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#223631] mb-1.5">
                  Service Needed
                </label>
                <select
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value)}
                  className="w-full px-4 py-2.5 text-sm bg-[#F9F8F6] border border-[#E5E2DC] rounded-lg focus:outline-none focus:border-[#223631]"
                >
                  {services.map((s) => (
                    <option key={s.title} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#223631] mb-1.5">
                  Preferred Date
                </label>
                <input
                  type="date"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full px-4 py-2.5 text-sm bg-[#F9F8F6] border border-[#E5E2DC] rounded-lg focus:outline-none focus:border-[#223631]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#223631] mb-1.5">
                Site Location / Address
              </label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Area, landmark, or city"
                className="w-full px-4 py-2.5 text-sm bg-[#F9F8F6] border border-[#E5E2DC] rounded-lg focus:outline-none focus:border-[#223631]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#223631] mb-1.5">
                Project Notes (Optional)
              </label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. Need Italian marble for 2 floors + CPVC pipe quote"
                className="w-full px-4 py-2.5 text-sm bg-[#F9F8F6] border border-[#E5E2DC] rounded-lg focus:outline-none focus:border-[#223631]"
              />
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#8C0A09] hover:bg-[#700807] text-white font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Request Booking on WhatsApp
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}