"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Minus,
  Plus,
  Trash2,
  Truck,
  ChevronRight,
  ShoppingBag,
} from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const {
    items,
    truckPooling,
    setTruckPooling,
    updateQuantity,
    removeFromCart,
    subtotal,
    deliveryDiscount,
    deliveryFee,
    totalAmount,
  } = useCart();

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7">
        <h1 className="text-lg font-bold text-gray-900 sm:text-xl">
          Shopping Cart ({items.length}{" "}
          {items.length === 1 ? "item" : "items"})
        </h1>

        {items.length === 0 ? (
          <div className="py-14 text-center">
            <ShoppingBag className="mx-auto h-10 w-10 text-gray-300" />
            <p className="mt-3 text-sm font-semibold text-gray-700">
              Your FarmLink cart is empty
            </p>
            <p className="mt-1 text-xs text-gray-500">
              Browse fresh Grade A produce from verified Bangladeshi farmers.
            </p>
            <Link
              href="/marketplace"
              className="mt-4 inline-flex rounded-lg bg-[#16A34A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#15803D]"
            >
              Explore Marketplace
            </Link>
          </div>
        ) : (
          <>
            {/* Itemized Cart Cards */}
            <div className="mt-5 space-y-3">
              {items.map(({ crop, quantity }) => (
                <div
                  key={crop.id}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-gray-200 bg-white p-3.5 shadow-2xs"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <Image
                      src={crop.image}
                      alt={crop.name}
                      width={56}
                      height={56}
                      className="h-14 w-14 shrink-0 rounded-lg object-cover border border-gray-100"
                    />
                    <div className="min-w-0">
                      <Link
                        href={`/marketplace/${crop.slug}`}
                        className="block truncate text-sm font-bold text-gray-900 hover:text-[#16A34A]"
                      >
                        {crop.name} - {quantity} {crop.unit}
                      </Link>
                      <p className="text-xs font-medium text-gray-500">
                        {crop.grade} • ৳{crop.price}/{crop.unit}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 ml-auto">
                    <span className="text-sm font-bold text-gray-900">
                      ৳{crop.price * quantity}
                    </span>

                    <div className="flex items-center rounded-lg border border-gray-200 bg-gray-50">
                      <button
                        type="button"
                        onClick={() => updateQuantity(crop.id, -1)}
                        aria-label={`Decrease ${crop.name}`}
                        className="px-2.5 py-1.5 text-gray-600 hover:text-gray-900"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="px-2.5 text-xs font-bold text-gray-900">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(crop.id, 1)}
                        aria-label={`Increase ${crop.name}`}
                        className="px-2.5 py-1.5 text-gray-600 hover:text-gray-900"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(crop.id)}
                      aria-label={`Remove ${crop.name}`}
                      className="rounded-lg p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Shared Truck Pooling Toggle */}
            <div className="mt-5 flex items-center justify-between gap-3 rounded-xl border border-green-100 bg-[#F0FDF4] px-4 py-3">
              <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-gray-800">
                <Truck className="h-4 w-4 text-[#16A34A] shrink-0" />
                <span>Shared Truck Pooling (Save Delivery Cost)</span>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={truckPooling}
                onClick={() => setTruckPooling(!truckPooling)}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full transition-colors ${
                  truckPooling ? "bg-[#16A34A]" : "bg-gray-300"
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-5 w-5 translate-y-0.5 rounded-full bg-white shadow transition-transform ${
                    truckPooling ? "translate-x-5" : "translate-x-0.5"
                  }`}
                />
              </button>
            </div>

            {/* Breakdown & Proceed to Checkout */}
            <div className="mt-5 space-y-2 border-t border-gray-100 pt-4 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span className="font-semibold text-gray-900">৳{subtotal}</span>
              </div>
              {truckPooling && (
                <div className="flex justify-between text-[#16A34A]">
                  <span>Delivery Discount (Pooled)</span>
                  <span className="font-semibold">-৳{deliveryDiscount}</span>
                </div>
              )}
              <div className="flex justify-between text-gray-600">
                <span>Delivery</span>
                <span className="font-semibold text-gray-900">
                  ৳{deliveryFee}
                </span>
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-4 border-t border-gray-100 pt-4">
                <div>
                  <span className="text-xs font-medium text-gray-500">
                    Total
                  </span>
                  <p className="text-xl font-extrabold text-gray-900">
                    ৳{totalAmount}
                  </p>
                </div>

                <Link
                  href="/checkout"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#16A34A] px-6 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-[#15803D] transition-colors"
                >
                  <span>Proceed to Checkout</span>
                  <ChevronRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
