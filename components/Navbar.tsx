"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Search, ShoppingCart, Menu, X, User } from "lucide-react";
import { useCart } from "@/context/CartContext";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Marketplace", href: "/marketplace" },
  { label: "Market Prices", href: "/market-prices" },
  { label: "Services", href: "/services" },
  { label: "Dashboard", href: "/dashboard" },
  { label: "About", href: "/about" },
];

export function FarmLinkLogo({ light = false }: { light?: boolean }) {
  return (
    <div className="flex items-center gap-2">
      <svg
        width="28"
        height="28"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M6 25C6 15 13 7 26 6C25 19 17 26 6 25Z"
          fill={light ? "#86EFAC" : "#16A34A"}
        />
        <path
          d="M6 25C10 19 16 14 25 7"
          stroke={light ? "#14532D" : "#FFFFFF"}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M11 26C11 21 14 17 19 15"
          stroke={light ? "#BBF7D0" : "#14532D"}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
      <span
        className={`text-xl font-bold tracking-tight ${
          light ? "text-white" : "text-[#14532D]"
        }`}
      >
        FarmLink
      </span>
    </div>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { totalItemsCount } = useCart();
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (trimmed) {
      router.push(`/marketplace?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/marketplace");
    }
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white shadow-sm">
      {/* Top Dark Forest Green Utility Bar */}
      <div className="bg-[#14532D] text-white text-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 sm:px-6">
          <p className="font-medium tracking-wide text-green-50">
            Grow Together. Prosper Together.
          </p>
          <div className="flex items-center gap-3 text-green-100">
            <Link href="/help" className="hover:text-white transition-colors">
              Help
            </Link>
            <span className="text-green-400/60">|</span>
            <Link href="/login" className="hover:text-white transition-colors">
              Login
            </Link>
            <span className="text-green-400/60">|</span>
            <Link href="/register" className="hover:text-white transition-colors">
              Register
            </Link>
          </div>
        </div>
      </div>

      {/* Main White Navbar */}
      <div className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          {/* Logo */}
          <Link href="/" className="shrink-0">
            <FarmLinkLogo />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative py-1 text-sm font-medium transition-colors ${
                    isActive
                      ? "text-[#14532D] font-semibold"
                      : "text-gray-600 hover:text-[#16A34A]"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute inset-x-0 -bottom-3 h-0.5 rounded-full bg-[#16A34A]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Search + Cart + Avatar */}
          <div className="flex items-center gap-3">
            <form
              onSubmit={handleSearch}
              className="hidden md:flex items-center rounded-full border border-gray-300 bg-gray-50 px-3 py-1.5 focus-within:border-[#16A34A] focus-within:bg-white transition-colors"
            >
              <Search className="h-4 w-4 text-gray-400 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search produce, seeds, tools..."
                className="ml-2 w-44 lg:w-52 bg-transparent text-xs text-gray-800 placeholder-gray-400 focus:outline-none"
              />
            </form>

            <Link
              href="/cart"
              aria-label="Shopping Cart"
              className="relative flex h-9 w-9 items-center justify-center rounded-full text-gray-700 hover:bg-green-50 hover:text-[#16A34A] transition-colors"
            >
              <ShoppingCart className="h-5 w-5" />
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#16A34A] px-1 text-[10px] font-bold text-white">
                {totalItemsCount}
              </span>
            </Link>

            <Link
              href="/profile"
              aria-label="User Profile"
              className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border-2 border-[#16A34A]/30 bg-green-100 text-[#14532D] hover:border-[#16A34A] transition-colors"
            >
              <User className="h-5 w-5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden rounded-lg p-1.5 text-gray-600 hover:bg-gray-100"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-gray-100 bg-white px-4 py-3 lg:hidden">
            <form
              onSubmit={handleSearch}
              className="mb-3 flex items-center rounded-full border border-gray-300 bg-gray-50 px-3 py-1.5"
            >
              <Search className="h-4 w-4 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search produce, seeds, tools..."
                className="ml-2 w-full bg-transparent text-xs text-gray-800 focus:outline-none"
              />
            </form>
            <nav className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-lg px-3 py-2 text-sm font-medium ${
                      isActive
                        ? "bg-green-50 text-[#14532D] font-semibold"
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
