"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, MessageCircle, CheckCircle2 } from "lucide-react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const encoded = encodeURIComponent(
      `Hello Vishal Marble,\n• Name: *${name}*\n• Phone: ${phone}\n• Message: ${message}`
    );
    window.open(`https://wa.me/918409949407?text=${encoded}`, "_blank");
    setSent(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="mb-12">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8C0A09]">
          Get in Touch
        </p>
        <h1 className="font-serif text-4xl font-bold text-[#223631] mt-2">
          Visit Our Showroom
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#1C1C1C]/75 max-w-2xl">
          Have questions about marble lots, tile availability, or borewell pipe
          pricing? Reach out or drop by the showroom.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Showroom Details */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-[#223631] text-white rounded-2xl p-8 space-y-6">
            <h2 className="font-serif text-2xl font-bold">Contact Details</h2>
            <ul className="space-y-5 text-sm text-[#E5E2DC]/90">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#8C0A09] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Showroom Address</p>
                  <p>Supriya Chawwani Road, NH-727, Bettiah, Bihar 845438</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#8C0A09] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Phone / WhatsApp</p>
                  <p>+91 8409949407</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#8C0A09] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Email</p>
                  <p>vishalmarble.2004@gmail.com</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#8C0A09] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Business Hours</p>
                  <p>Monday – Saturday: 9:30 AM – 7:00 PM</p>
                  <p>Sunday: 9:30 AM – 4:00 PM</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Quick Inquiry Form */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="lg:col-span-7 bg-white border border-[#E5E2DC] rounded-2xl p-6 sm:p-8 shadow-sm"
        >
          <h2 className="font-serif text-2xl font-bold text-[#223631] mb-6 border-b border-[#E5E2DC] pb-4">
            Send a Quick Inquiry
          </h2>

          {sent && (
            <div className="mb-6 flex items-start gap-2.5 bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm p-4 rounded-lg">
              <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
              <p>Your message is ready to send in WhatsApp!</p>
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
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                  placeholder="10-digit mobile number"
                  className="w-full px-4 py-2.5 text-sm bg-[#F9F8F6] border border-[#E5E2DC] rounded-lg focus:outline-none focus:border-[#223631]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#223631] mb-1.5">
                How can we help? *
              </label>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us about your stone, tile, or plumbing requirement..."
                className="w-full px-4 py-2.5 text-sm bg-[#F9F8F6] border border-[#E5E2DC] rounded-lg focus:outline-none focus:border-[#223631]"
              />
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#8C0A09] hover:bg-[#700807] text-white font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Send Message on WhatsApp
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}