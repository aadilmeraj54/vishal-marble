import Link from "next/link";
import { MapPin, Phone, Mail, Clock, ExternalLink } from "lucide-react";

const MAPS_URL =
  "https://www.google.com/maps/place/VISHAL+MARBLE/@26.8073312,84.5076899,17z/data=!3m1!4b1!4m6!3m5!1s0x39936f42905d07a1:0x57d6cfb548c823c4!8m2!3d26.8073312!4d84.5076899!16s%2Fg%2F11q1c_jmnv?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D";

export default function Footer() {
  return (
    <footer className="bg-[#223631] text-white border-t border-white/10 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div>
            <Link href="/" className="inline-flex flex-col leading-none">
              <span className="font-serif text-2xl font-bold tracking-[0.08em] text-[#E5E2DC]">
                VISHAL MARBLE
              </span>
              <span className="text-[10px] font-medium tracking-[0.28em] text-[#E5E2DC]/70 mt-1.5 uppercase">
                Stone &bull; Tiles &bull; Plumbing
              </span>
            </Link>
            <p className="mt-4 text-sm text-[#E5E2DC]/75 leading-relaxed">
              Since 2004 — more than two decades in the marble industry. Your
              trusted destination in Bettiah for marbles, granites, tiles, and
              borewell &amp; plumbing fittings.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E5E2DC]/60 mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-[#E5E2DC]/85">
              <li>
                <Link href="/catalog" className="hover:text-white transition-colors">
                  Stone &amp; Tile Catalog
                </Link>
              </li>
              <li>
                <Link
                  href="/boring-fittings"
                  className="hover:text-white transition-colors"
                >
                  Boring &amp; Plumbing Fittings
                </Link>
              </li>
              <li>
                <Link
                  href="/calculator"
                  className="hover:text-white transition-colors"
                >
                  Area &amp; Cost Calculator
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact Showroom
                </Link>
              </li>
            </ul>
          </div>

          {/* Collections */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E5E2DC]/60 mb-4">
              Collections
            </h3>
            <ul className="space-y-2.5 text-sm text-[#E5E2DC]/85">
              <li>Italian &amp; Indian Marble</li>
              <li>Polished &amp; Flamed Granite</li>
              <li>Wall Tiles &amp; Floor Tiles</li>
              <li>Vitrified &amp; Sanitaryware</li>
              <li>CPVC &amp; PVC/UPVC Pipes</li>
              <li>Water Storage Tanks</li>
            </ul>
          </div>

          {/* Showroom Details */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E5E2DC]/60 mb-4">
              Showroom
            </h3>
            <ul className="space-y-3 text-sm text-[#E5E2DC]/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#8C0A09] shrink-0 mt-0.5" />
                <div>
                  <p className="leading-snug">
                    Beside St. Joseph Girl&apos;s School, Supriya Chawwani Road,
                    NH-727, Bettiah, Bihar 845438
                  </p>
                  <a
                    href={MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-white underline underline-offset-4 mt-1 hover:text-[#E5E2DC]"
                  >
                    Directions <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#8C0A09] shrink-0" />
                <a href="tel:+918409949407" className="hover:text-white">
                  +91 840 9949 407
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#8C0A09] shrink-0" />
                <a
                  href="mailto:vishalmarble.2004@gmail.com"
                  className="hover:text-white break-all"
                >
                  vishalmarble.2004@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#8C0A09] shrink-0 mt-0.5" />
                <div>
                  <p>Mon – Sat: 9:30 AM – 7:00 PM</p>
                  <p>Sunday: 9:30 AM – 4:00 PM</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E5E2DC]/60">
          <p>&copy; 2026 Vishal Marble. All rights reserved.</p>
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