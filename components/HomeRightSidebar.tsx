"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ShoppingCart,
  Truck,
  Minus,
  Plus,
  Mic,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import MarketPriceChart from "./MarketPriceChart";

export default function HomeRightSidebar() {
  const {
    items,
    truckPooling,
    setTruckPooling,
    updateQuantity,
    subtotal,
    deliveryFee,
    totalAmount,
  } = useCart();

  return (
    <aside className="flex flex-col gap-5">
      {/* Shopping Cart Widget */}
      <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
        <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
          <ShoppingCart className="h-4 w-4 text-[#16A34A]" />
          <h2 className="text-sm font-bold text-gray-900">
            Shopping Cart ({items.length} {items.length === 1 ? "item" : "items"})
          </h2>
        </div>

        {items.length === 0 ? (
          <p className="py-6 text-center text-xs text-gray-500">
            Your cart is empty. Add fresh crops from the marketplace!
          </p>
        ) : (
          <div className="divide-y divide-gray-100">
            {items.slice(0, 3).map(({ crop, quantity }) => (
              <div
                key={crop.id}
                className="flex items-center justify-between gap-2.5 py-3"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Image
                    src={crop.image}
                    alt={crop.name}
                    width={40}
                    height={40}
                    className="h-10 w-10 shrink-0 rounded-lg object-cover border border-gray-100"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-gray-900">
                      {crop.name} - {quantity} {crop.unit}
                    </p>
                    <p className="text-xs font-medium text-gray-500">
                      ৳{crop.price * quantity}
                    </p>
                  </div>
                </div>

                <div className="flex items-center rounded-md border border-gray-200 bg-gray-50">
                  <button
                    type="button"
                    onClick={() => updateQuantity(crop.id, -1)}
                    aria-label={`Decrease ${crop.name}`}
                    className="px-1.5 py-1 text-gray-600 hover:text-gray-900"
                  >
                    <Minus className="h-3 w-3" />
                  </button>
                  <span className="px-2 text-xs font-semibold text-gray-800">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateQuantity(crop.id, 1)}
                    aria-label={`Increase ${crop.name}`}
                    className="px-1.5 py-1 text-gray-600 hover:text-gray-900"
                  >
                    <Plus className="h-3 w-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Shared Truck Pooling Toggle */}
        <div className="mt-2 flex items-center justify-between gap-2 rounded-lg bg-[#F0FDF4] px-3 py-2.5 border border-green-100">
          <div className="flex items-center gap-2 text-xs font-medium text-gray-700">
            <Truck className="h-4 w-4 text-[#16A34A] shrink-0" />
            <span>Shared Truck Pooling (Save Delivery Cost)</span>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={truckPooling}
            onClick={() => setTruckPooling(!truckPooling)}
            className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full transition-colors ${
              truckPooling ? "bg-[#16A34A]" : "bg-gray-300"
            }`}
          >
            <span
              className={`pointer-events-none inline-block h-4 w-4 translate-y-0.5 rounded-full bg-white shadow transition-transform ${
                truckPooling ? "translate-x-4" : "translate-x-0.5"
              }`}
            />
          </button>
        </div>

        {/* Totals */}
        <div className="mt-3 space-y-1.5 border-t border-gray-100 pt-3 text-xs">
          <div className="flex justify-between text-gray-600">
            <span>Subtotal</span>
            <span className="font-medium text-gray-900">৳{subtotal}</span>
          </div>
          <div className="flex justify-between text-gray-600">
            <span>Delivery</span>
            <span className="font-medium text-gray-900">৳{deliveryFee}</span>
          </div>
          <div className="flex justify-between pt-1 text-sm font-bold text-gray-900">
            <span>Total</span>
            <span>৳{totalAmount}</span>
          </div>
        </div>

        <Link
          href="/cart"
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-[#16A34A] px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-[#15803D] transition-colors"
        >
          <span>Pay with</span>
          <span className="rounded bg-white px-1.5 py-0.5 text-[10px] font-extrabold text-[#14532D]">
            SSLCommerz
          </span>
        </Link>
      </div>

      {/* Farmer Dashboard Mini Preview */}
      <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
        <div className="flex items-center justify-between pb-3">
          <h2 className="text-sm font-bold text-gray-900">Farmer Dashboard</h2>
          <Link
            href="/dashboard"
            className="text-[11px] font-semibold text-[#16A34A] hover:underline"
          >
            Open →
          </Link>
        </div>

        {/* 3 Mini KPI Boxes */}
        <div className="grid grid-cols-3 gap-2">
          <div className="rounded-lg border border-gray-100 bg-gray-50/70 p-2">
            <p className="text-[10px] text-gray-500">Total Sales</p>
            <p className="mt-0.5 text-xs font-bold text-gray-900">৳48,500</p>
          </div>
          <div className="rounded-lg border border-gray-100 bg-gray-50/70 p-2">
            <p className="text-[10px] text-gray-500">Active Crops</p>
            <p className="mt-0.5 text-xs font-bold text-gray-900">12</p>
          </div>
          <div className="rounded-lg border border-gray-100 bg-gray-50/70 p-2">
            <p className="text-[10px] text-gray-500">Orders</p>
            <p className="mt-0.5 text-xs font-bold text-gray-900">5</p>
          </div>
        </div>

        {/* Mini Chart */}
        <div className="mt-3 rounded-lg border border-gray-100 bg-white p-2.5">
          <div className="mb-1 flex items-center justify-between">
            <p className="text-[11px] font-semibold text-gray-700">
              Market Price Trend (Rice &amp; Tomatoes)
            </p>
            <TrendingUp className="h-3.5 w-3.5 text-[#16A34A]" />
          </div>
          <MarketPriceChart compact dataKey="rice" />
        </div>

        {/* Bottom 2 Feature Pills */}
        <div className="mt-3 grid grid-cols-2 gap-2">
          <div className="flex items-center gap-2 rounded-lg border border-gray-100 bg-[#F0FDF4] p-2">
            <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-[#16A34A] shadow-xs">
              <Mic className="h-3.5 w-3.5" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-[10px] font-bold text-gray-800">
                Bengali Voice Input
              </p>
              <p className="text-[9px] text-gray-500">(bn-BD)</p>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-lg border border-gray-100 bg-[#F0FDF4] p-2">
            <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-[#16A34A] shadow-xs">
              <ShieldCheck className="h-3.5 w-3.5" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-[10px] font-bold text-gray-800">
                AI Crop Grade
              </p>
              <p className="text-[9px] font-semibold text-[#16A34A]">
                94% Verified
              </p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
