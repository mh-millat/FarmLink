"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  BadgeCheck,
  Check,
  Heart,
  MapPin,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingCart,
  Star,
  Truck,
} from "lucide-react";
import { CROPS } from "@/lib/mock-data";
import { useCart } from "@/context/CartContext";
import CropCard from "@/components/CropCard";

export default function CropDetailsPage() {
  const params = useParams<{ slug: string }>();
  const crop = CROPS.find((c) => c.slug === params.slug) ?? CROPS[0];

  const { addToCart, wishlist, toggleWishlist } = useCart();
  const [quantity, setQuantity] = useState(crop.minOrderKg);
  const [added, setAdded] = useState(false);

  const isWishlisted = wishlist.includes(crop.id);
  const relatedCrops = CROPS.filter((c) => c.id !== crop.id).slice(0, 4);

  const isFairPrice =
    crop.price >= crop.fairPriceMin && crop.price <= crop.fairPriceMax;

  const handleAdd = () => {
    addToCart(crop, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      {/* Breadcrumb */}
      <Link
        href="/marketplace"
        className="mb-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#16A34A] hover:text-[#14532D]"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Marketplace
      </Link>

      {/* Main Details Card */}
      <div className="grid grid-cols-1 gap-8 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm lg:grid-cols-12 lg:p-8">
        {/* Left Photo */}
        <div className="lg:col-span-5">
          <div className="relative h-80 w-full overflow-hidden rounded-xl border border-gray-100 bg-gray-50 sm:h-96">
            <Image
              src={crop.image}
              alt={crop.name}
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
            <span className="absolute left-3 top-3 rounded-full bg-[#DCFCE7] px-3 py-1 text-xs font-bold text-[#166534] shadow-xs">
              {crop.grade} • AI {crop.aiConfidence}% Verified
            </span>
            <button
              type="button"
              onClick={() => toggleWishlist(crop.id)}
              className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-gray-600 shadow-sm hover:text-red-500"
              aria-label="Toggle Wishlist"
            >
              <Heart
                className={`h-4 w-4 ${
                  isWishlisted ? "fill-red-500 text-red-500" : ""
                }`}
              />
            </button>
          </div>
        </div>

        {/* Right Info */}
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-gray-500">
              <span className="rounded-md bg-green-50 px-2.5 py-0.5 font-semibold text-[#166534]">
                {crop.category}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-[#16A34A]" />
                {crop.district}, Bangladesh
              </span>
              <span>•</span>
              <span>Harvested {crop.harvestDate}</span>
            </div>

            <h1 className="mt-2.5 text-2xl font-extrabold text-gray-900 sm:text-3xl">
              {crop.name}
            </h1>
            <p className="text-sm font-medium text-gray-500">
              {crop.bengaliName}
            </p>

            <div className="mt-3 flex items-center gap-4">
              <span className="text-2xl font-extrabold text-[#14532D]">
                ৳{crop.price}
                <span className="text-sm font-medium text-gray-500">
                  /{crop.unit}
                </span>
              </span>
              <div className="flex items-center gap-1 text-sm text-gray-600">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                <span className="font-semibold text-gray-900">
                  {crop.rating}
                </span>
                <span>({crop.reviewCount} reviews)</span>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-gray-700">
              {crop.description}
            </p>

            {/* Fair Price & AI Quality Strip */}
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-green-100 bg-[#F0FDF4] p-3.5">
                <div className="flex items-center gap-2 text-xs font-bold text-[#14532D]">
                  <ShieldCheck className="h-4 w-4 text-[#16A34A]" />
                  <span>AI Grade Quality</span>
                </div>
                <p className="mt-1 text-xs text-gray-700">
                  {crop.grade} ({crop.aiConfidence}% confidence) — Checked for color, size &amp; freshness.
                </p>
              </div>

              <div className="rounded-xl border border-gray-200 bg-gray-50 p-3.5">
                <div className="flex items-center justify-between text-xs font-bold text-gray-900">
                  <span>Fair-Price Indicator</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] ${
                      isFairPrice
                        ? "bg-[#DCFCE7] text-[#166534]"
                        : "bg-amber-100 text-amber-800"
                    }`}
                  >
                    {isFairPrice ? "Fair Market Price" : "Above Range"}
                  </span>
                </div>
                <p className="mt-1 text-xs text-gray-600">
                  Today&apos;s {crop.district} range: ৳{crop.fairPriceMin}–৳
                  {crop.fairPriceMax}/{crop.unit}
                </p>
              </div>
            </div>

            {/* Verified Farmer Box */}
            <div className="mt-4 flex items-center justify-between rounded-xl border border-gray-200 bg-white p-3.5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#14532D] text-sm font-bold text-white">
                  {crop.farmerName.charAt(0)}
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <p className="text-sm font-bold text-gray-900">
                      {crop.farmerName}
                    </p>
                    {crop.farmerVerified && (
                      <BadgeCheck className="h-4 w-4 text-[#16A34A]" />
                    )}
                  </div>
                  <p className="text-xs text-gray-500">
                    Verified Farmer • {crop.availableQtyKg} {crop.unit} available
                  </p>
                </div>
              </div>
              <span className="hidden sm:inline-flex items-center gap-1 rounded-lg bg-green-50 px-2.5 py-1 text-xs font-semibold text-[#166534]">
                <Truck className="h-3.5 w-3.5" />
                Truck Pool Ready
              </span>
            </div>
          </div>

          {/* Quantity & Actions */}
          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-gray-100 pt-5">
            <div className="flex items-center rounded-lg border border-gray-300 bg-gray-50">
              <button
                type="button"
                onClick={() =>
                  setQuantity((q) => Math.max(crop.minOrderKg, q - 1))
                }
                className="px-3 py-2 text-gray-600 hover:text-gray-900"
                aria-label="Decrease quantity"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="px-4 text-sm font-bold text-gray-900">
                {quantity} {crop.unit}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                className="px-3 py-2 text-gray-600 hover:text-gray-900"
                aria-label="Increase quantity"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#16A34A] px-6 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-[#15803D] transition-colors"
            >
              {added ? (
                <>
                  <Check className="h-4 w-4" />
                  Added to Cart (৳{crop.price * quantity})
                </>
              ) : (
                <>
                  <ShoppingCart className="h-4 w-4" />
                  Add to Cart • ৳{crop.price * quantity}
                </>
              )}
            </button>

            <Link
              href="/cart"
              className="rounded-lg border border-[#14532D] px-5 py-2.5 text-sm font-bold text-[#14532D] hover:bg-green-50 transition-colors"
            >
              View Cart
            </Link>
          </div>
        </div>
      </div>

      {/* Related Crops */}
      <section className="mt-10">
        <h2 className="mb-4 text-lg font-bold text-gray-900">
          More Fresh Crops
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {relatedCrops.map((item) => (
            <CropCard key={item.id} crop={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
