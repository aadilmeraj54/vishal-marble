"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ShoppingBag, Phone } from "lucide-react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Catalog", href: "/catalog" },
  { name: "Boring & Pipes", href: "/boring-fittings" },
  { name: "Calculator", href: "/calculator" },
  { name: "Services", href: "/services" },
  { name: "Projects", href: "/projects" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#223631] text-white border-b border-white/10 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex flex-col leading-none group">
            <span className="font-serif text-2xl font-bold tracking-wider text-white">
              VISHAL <span className="text-[#E5E2DC]">MARBLE</span>
            </span>
            <span className="text-[10px] tracking-[0.25em] uppercase text-[#E5E2DC]/75 mt-1">
              Stone • Tiles • Plumbing
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-[#E5E2DC] hover:text-white transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center space-x-4">
            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center gap-2 bg-[#8C0A09] hover:bg-[#700807] text-white text-sm font-medium px-4 py-2.5 rounded-md transition-colors"
            >
              <Phone className="w-4 h-4" />
              Get Quote
            </Link>

            <button
              aria-label="Open Cart"
              className="relative p-2 text-[#E5E2DC] hover:text-white transition-colors"
            >
              <ShoppingBag className="w-5 h-5" />
              <span className="absolute -top-0.5 -right-0.5 bg-[#8C0A09] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                0
              </span>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              aria-label="Toggle Menu"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-[#E5E2DC] hover:text-white"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#182723] border-t border-white/10 px-4 py-4 space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 px-3 rounded-md text-sm font-medium text-[#E5E2DC] hover:bg-[#223631] hover:text-white transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-2 block text-center bg-[#8C0A09] hover:bg-[#700807] text-white text-sm font-medium py-2.5 rounded-md transition-colors"
          >
            Get Quote
          </Link>
        </div>
      )}
    </header>
  );
}