import Link from "next/link";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#223631] text-[#E5E2DC] border-t border-white/10 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex flex-col leading-none">
              <span className="font-serif text-2xl font-bold tracking-wider text-white">
                VISHAL <span className="text-[#E5E2DC]">MARBLE</span>
              </span>
              <span className="text-[10px] tracking-[0.25em] uppercase text-[#E5E2DC]/70 mt-1">
                Stone • Tiles • Plumbing
              </span>
            </div>
            <p className="text-sm text-[#E5E2DC]/80 leading-relaxed">
              Your trusted destination for imported marbles, granites, vitrified
              tiles, and borewell &amp; plumbing fittings.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/catalog" className="hover:text-white transition-colors">
                  Stone &amp; Tile Catalog
                </Link>
              </li>
              <li>
                <Link href="/boring-fittings" className="hover:text-white transition-colors">
                  Boring &amp; Plumbing Fittings
                </Link>
              </li>
              <li>
                <Link href="/calculator" className="hover:text-white transition-colors">
                  Area &amp; Cost Calculator
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors">
                  Services &amp; Booking
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-white transition-colors">
                  Projects Gallery
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Collections
            </h3>
            <ul className="space-y-2.5 text-sm text-[#E5E2DC]/80">
              <li>Italian &amp; Indian Marble</li>
              <li>Polished &amp; Flamed Granite</li>
              <li>Vitrified &amp; Wall Tiles</li>
              <li>CPVC &amp; PVC/UPVC Pipes</li>
              <li>Water Storage Tanks</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Showroom
            </h3>
            <ul className="space-y-3 text-sm text-[#E5E2DC]/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#8C0A09] shrink-0 mt-0.5" />
                <span>Main Road Showroom, Your City</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#8C0A09] shrink-0" />
                <span>+91 XXXXX XXXXX</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#8C0A09] shrink-0" />
                <span>info@vishalmarble.com</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#8C0A09] shrink-0" />
                <span>Mon – Sun: 9:30 AM – 8:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E5E2DC]/65">
          <p>&copy; {new Date().getFullYear()} Vishal Marble. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/contact" className="hover:text-white transition-colors">
              Contact Us
            </Link>
            <Link href="/admin" className="hover:text-white transition-colors">
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}