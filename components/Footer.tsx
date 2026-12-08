import Link from "next/link";
import { Phone } from "lucide-react";
import { FarmLinkLogo } from "./Navbar";

export default function Footer() {
  return (
    <footer className="mt-auto w-full bg-[#14532D] text-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-3">
            <FarmLinkLogo light />
            <p className="text-sm text-green-100/90">
              Together for a Greener Bangladesh
            </p>
            <div className="flex items-center gap-2.5 pt-2">
              <a
                href="#facebook"
                aria-label="Facebook"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 text-green-100 hover:bg-white/10 hover:text-white transition-colors"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M13.5 9H16V6h-2.5C11.57 6 10 7.57 10 9.5V11H8v3h2v7h3v-7h2.5l.5-3H13v-1.5c0-.28.22-.5.5-.5z" />
                </svg>
              </a>
              <a
                href="#youtube"
                aria-label="YouTube"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 text-green-100 hover:bg-white/10 hover:text-white transition-colors"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.94C17.93 4.8 12 4.8 12 4.8s-5.93 0-7.64.45a2.75 2.75 0 0 0-1.94 1.94A28.7 28.7 0 0 0 2 12a28.7 28.7 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.94c1.71.45 7.64.45 7.64.45s5.93 0 7.64-.45a2.75 2.75 0 0 0 1.94-1.94A28.7 28.7 0 0 0 22 12a28.7 28.7 0 0 0-.42-4.81zM10 15V9l5.2 3-5.2 3z" />
                </svg>
              </a>
              <a
                href="#whatsapp"
                aria-label="WhatsApp"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 text-green-100 hover:bg-white/10 hover:text-white transition-colors"
              >
                <Phone className="h-4 w-4" />
              </a>
              <a
                href="#linkedin"
                aria-label="LinkedIn"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 text-green-100 hover:bg-white/10 hover:text-white transition-colors"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.25 8.22C14.37 8.22 13.45 9.25 13 9.98V8.5H9.63C9.68 9.48 9.63 19.5 9.63 19.5H13V13.36C13 13.02 13.03 12.69 13.13 12.45C13.4 11.78 14.01 11.09 15.04 11.09C16.38 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2 space-y-2.5">
            <h3 className="text-sm font-semibold text-white">Quick Links</h3>
            <ul className="space-y-1.5 text-xs text-green-100/80">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/marketplace" className="hover:text-white transition-colors">
                  Marketplace
                </Link>
              </li>
              <li>
                <Link href="/market-prices" className="hover:text-white transition-colors">
                  Market Prices
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-white transition-colors">
                  Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* For Farmers */}
          <div className="md:col-span-3 space-y-2.5">
            <h3 className="text-sm font-semibold text-white">For Farmers</h3>
            <ul className="space-y-1.5 text-xs text-green-100/80">
              <li>
                <Link href="/dashboard" className="hover:text-white transition-colors">
                  Sell Crops
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors">
                  Weather Alerts
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-white transition-colors">
                  Voice Support
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors">
                  Machinery Rental
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="md:col-span-2 space-y-2.5">
            <h3 className="text-sm font-semibold text-white">Company</h3>
            <ul className="space-y-1.5 text-xs text-green-100/80">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/help" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white transition-colors">
                  Terms
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-white/15 pt-5 text-center text-xs text-green-100/75">
          © 2026 FarmLink. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
