"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, Star, Check } from "lucide-react";
import { type CropItem } from "@/lib/mock-data";
import { useCart } from "@/context/CartContext";

export default function CropCard({ crop }: { crop: CropItem }) {
  const { addToCart, wishlist, toggleWishlist } = useCart();
  const [justAdded, setJustAdded] = useState(false);
  const isWishlisted = wishlist.includes(crop.id);

  const handleAdd = () => {
    addToCart(crop, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <div className="group flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md">
      {/* Crop Image + Wishlist Heart */}
      <div className="relative h-36 w-full overflow-hidden bg-gray-100">
        <Link href={`/marketplace/${crop.slug}`} className="block h-full w-full relative">
          <Image
            src={crop.image}
            alt={crop.name}
            fill
            sizes="(max-width: 768px) 100vw, 25vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </Link>
        <button
          type="button"
          onClick={() => toggleWishlist(crop.id)}
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
          className="absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-white/95 text-gray-500 shadow-sm hover:text-red-500 transition-colors"
        >
          <Heart
            className={`h-4 w-4 ${
              isWishlisted ? "fill-red-500 text-red-500" : ""
            }`}
          />
        </button>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-3.5">
        <div className="flex items-start justify-between gap-2">
          <Link
            href={`/marketplace/${crop.slug}`}
            className="text-sm font-bold text-gray-900 hover:text-[#16A34A] transition-colors line-clamp-1"
          >
            {crop.name}
          </Link>
          <span
            className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
              crop.grade === "Grade A"
                ? "bg-[#DCFCE7] text-[#166534]"
                : "bg-amber-100 text-amber-800"
            }`}
          >
            {crop.grade}
          </span>
        </div>

        <p className="mt-1 text-sm font-bold text-gray-900">
          ৳{crop.price}/{crop.unit}
        </p>

        <div className="mt-1 flex items-center gap-1 text-xs text-gray-500">
          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
          <span className="font-medium text-gray-700">{crop.rating}</span>
          <span>({crop.reviewCount})</span>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className={`mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold text-white transition-colors ${
            justAdded
              ? "bg-[#14532D]"
              : "bg-[#16A34A] hover:bg-[#15803D]"
          }`}
        >
          {justAdded ? (
            <>
              <Check className="h-3.5 w-3.5" />
              Added to Cart
            </>
          ) : (
            "Add to Cart"
          )}
        </button>
      </div>
    </div>
  );
}
