"use client";

import {useState, useEffect} from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useCart } from "./CartContext";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/catalog", label: "Catalog" },
  { href: "/granite", label: "Granite" },
  { href: "/boring-fittings", label: "Boring & Pipes" },
  { href: "/idols-decor", label: "Idols & Decor" },
  { href: "/sanitaryware", label: "Sanitaryware" },
  { href: "/wall-tiles", label: "Wall Tiles" },
  { href: "/floor-tiles", label: "Floor Tiles" },
  { href: "/calculator", label: "Calculator" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  const pathname = usePathname();
  const { openCart, totalItems } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#223631] text-white border-b border-white/10 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Typographic Wordmark Logo */}
        <Link href="/" className="flex flex-col leading-none group">
          <span className="font-serif text-xl sm:text-2xl font-bold tracking-[0.08em] text-[#E5E2DC] group-hover:text-white transition-colors">
            VISHAL MARBLE
          </span>
          <span className="text-[9px] sm:text-[10px] font-medium tracking-[0.28em] text-[#E5E2DC]/70 mt-1.5 uppercase">
            Stone &bull; Tiles &bull; Plumbing
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={`${link.href}-${link.label}`}
                href={link.href}
                className={`text-sm font-medium transition-colors ${
                  active
                    ? "text-white border-b-2 border-[#8C0A09] pb-1"
                    : "text-[#E5E2DC]/80 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions: Cart + Mobile Menu */}
        <div className="flex items-center gap-3">
          <button
            onClick={openCart}
            className="relative inline-flex items-center justify-center p-2.5 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
            aria-label="Open quote cart"
          >
            <ShoppingBag className="w-5 h-5" />
            {mounted && totalItems > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-[#8C0A09] text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </button>

          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-lg hover:bg-white/10 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileOpen && (
        <nav className="lg:hidden bg-[#1a2a26] border-t border-white/10 px-4 py-4 space-y-2">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={`${link.href}-${link.label}`}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`block px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#8C0A09] text-white"
                    : "text-[#E5E2DC]/85 hover:bg-white/10"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}