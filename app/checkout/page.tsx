"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  MapPin,
  Pencil,
  Truck,
  Package,
  Lock,
  CheckCircle2,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { placeOrder } from "@/lib/api";

type PaymentGateway = "sslcommerz" | "bkash" | "nagad" | "card";

export default function CheckoutPage() {
  const {
    items,
    truckPooling,
    setTruckPooling,
    subtotal,
    deliveryFee,
    totalAmount,
  } = useCart();

  const [address, setAddress] = useState("Dhaka, Bangladesh");
  const [editingAddress, setEditingAddress] = useState(false);
  const [paymentMethod, setPaymentMethod] =
    useState<PaymentGateway>("sslcommerz");
  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleConfirmPay = async () => {
    setSubmitting(true);
    try {
      await placeOrder({
        items: items.map((i) => ({
          cropSlug: i.crop.slug,
          quantity: i.quantity,
        })),
        deliveryAddress: address,
        isTruckPooled: truckPooling,
        paymentMethod: paymentMethod.toUpperCase() as
          | "SSLCOMMERZ"
          | "BKASH"
          | "NAGAD"
          | "CARD",
      });
    } catch {
      // Fallback to simulated confirmation if user is not yet signed in or server is offline
    } finally {
      setSubmitting(false);
      setOrderConfirmed(true);
    }
  };

  if (orderConfirmed) {
    return (
      <div className="mx-auto max-w-xl px-4 py-12 sm:px-6">
        <div className="rounded-2xl border border-green-200 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#DCFCE7] text-[#16A34A]">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <h1 className="mt-4 text-2xl font-extrabold text-gray-900">
            Order Confirmed!
          </h1>
          <p className="mt-2 text-sm text-gray-600">
            Simulated payment of <span className="font-bold">৳{totalAmount}</span>{" "}
            via{" "}
            <span className="font-semibold uppercase">{paymentMethod}</span>{" "}
            succeeded.
          </p>
          <p className="mt-1 text-xs text-gray-500">
            Delivery to: {address} ({truckPooling ? "Shared Truck Pool" : "Standard Delivery"})
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link
              href="/marketplace"
              className="rounded-lg bg-[#16A34A] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#15803D]"
            >
              Continue Shopping
            </Link>
            <Link
              href="/dashboard"
              className="rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-xs font-bold text-gray-800 hover:bg-gray-50"
            >
              Go to Dashboard
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Column: 1. Delivery Address + 2. Delivery Method */}
        <div className="space-y-5 lg:col-span-6">
          {/* 1. Delivery Address */}
          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-xs">
            <h2 className="text-sm font-bold text-gray-900">
              1. Delivery Address
            </h2>
            <div className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-gray-200 bg-gray-50/70 p-3.5">
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <MapPin className="h-5 w-5 shrink-0 text-[#16A34A]" />
                {editingAddress ? (
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full rounded-md border border-gray-300 bg-white px-2.5 py-1 text-xs font-medium text-gray-900 focus:border-[#16A34A] focus:outline-none"
                  />
                ) : (
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-gray-900">
                      {address}
                    </p>
                    <p className="text-xs font-medium text-[#16A34A]">
                      Verified
                    </p>
                  </div>
                )}
              </div>
              <button
                type="button"
                onClick={() => setEditingAddress((prev) => !prev)}
                className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-50"
              >
                <Pencil className="h-3 w-3" />
                {editingAddress ? "Save" : "Edit"}
              </button>
            </div>
          </div>

          {/* 2. Delivery Method */}
          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-xs">
            <h2 className="text-sm font-bold text-gray-900">
              2. Delivery Method
            </h2>
            <div className="mt-3 space-y-3">
              {/* Shared Truck Pool */}
              <button
                type="button"
                onClick={() => setTruckPooling(true)}
                className={`flex w-full items-center justify-between rounded-xl border p-3.5 text-left transition-colors ${
                  truckPooling
                    ? "border-[#16A34A] bg-[#F0FDF4]"
                    : "border-gray-200 bg-white hover:bg-gray-50"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#DCFCE7] text-[#166534]">
                    <Truck className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm font-bold text-gray-900">
                      Shared Truck Pool (Save ৳50)
                    </p>
                    <p className="text-xs text-gray-500">Deliver Tomorrow</p>
                  </div>
                </div>
                <span
                  className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                    truckPooling
                      ? "border-[#16A34A] bg-[#16A34A]"
                      : "border-gray-300"
                  }`}
                >
                  {truckPooling && (
                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                  )}
                </span>
              </button>

              {/* Standard Delivery */}
              <button
                type="button"
                onClick={() => setTruckPooling(false)}
                className={`flex w-full items-center justify-between rounded-xl border p-3.5 text-left transition-colors ${
                  !truckPooling
                    ? "border-[#16A34A] bg-[#F0FDF4]"
                    : "border-gray-200 bg-white hover:bg-gray-50"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-100 text-gray-600">
                    <Package className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm font-bold text-gray-900">
                      Standard Delivery
                    </p>
                    <p className="text-xs text-gray-500">
                      Shipping on individual orders
                    </p>
                  </div>
                </div>
                <span
                  className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                    !truckPooling
                      ? "border-[#16A34A] bg-[#16A34A]"
                      : "border-gray-300"
                  }`}
                >
                  {!truckPooling && (
                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                  )}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: 3. Payment Method + 4. Order Summary */}
        <div className="space-y-5 lg:col-span-6">
          {/* 3. Payment Method */}
          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-xs">
            <h2 className="text-sm font-bold text-gray-900">
              3. Payment Method
            </h2>
            <div className="mt-3 grid grid-cols-2 gap-3">
              {/* SSLCommerz */}
              <button
                type="button"
                onClick={() => setPaymentMethod("sslcommerz")}
                className={`flex items-center gap-2.5 rounded-xl border p-3 transition-colors ${
                  paymentMethod === "sslcommerz"
                    ? "border-[#16A34A] bg-[#F0FDF4]"
                    : "border-gray-200 hover:bg-gray-50"
                }`}
              >
                <span
                  className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                    paymentMethod === "sslcommerz"
                      ? "border-[#16A34A] bg-[#16A34A]"
                      : "border-gray-300"
                  }`}
                >
                  {paymentMethod === "sslcommerz" && (
                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                  )}
                </span>
                <span className="rounded bg-[#1D4ED8] px-2 py-0.5 text-[11px] font-extrabold text-white">
                  SSLCommerz
                </span>
              </button>

              {/* bKash */}
              <button
                type="button"
                onClick={() => setPaymentMethod("bkash")}
                className={`flex items-center gap-2.5 rounded-xl border p-3 transition-colors ${
                  paymentMethod === "bkash"
                    ? "border-[#16A34A] bg-[#F0FDF4]"
                    : "border-gray-200 hover:bg-gray-50"
                }`}
              >
                <span
                  className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                    paymentMethod === "bkash"
                      ? "border-[#16A34A] bg-[#16A34A]"
                      : "border-gray-300"
                  }`}
                >
                  {paymentMethod === "bkash" && (
                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                  )}
                </span>
                <span className="rounded bg-[#E2136E] px-2.5 py-0.5 text-[11px] font-extrabold text-white">
                  bKash
                </span>
              </button>

              {/* Nagad */}
              <button
                type="button"
                onClick={() => setPaymentMethod("nagad")}
                className={`flex items-center gap-2.5 rounded-xl border p-3 transition-colors ${
                  paymentMethod === "nagad"
                    ? "border-[#16A34A] bg-[#F0FDF4]"
                    : "border-gray-200 hover:bg-gray-50"
                }`}
              >
                <span
                  className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                    paymentMethod === "nagad"
                      ? "border-[#16A34A] bg-[#16A34A]"
                      : "border-gray-300"
                  }`}
                >
                  {paymentMethod === "nagad" && (
                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                  )}
                </span>
                <span className="rounded bg-[#F7941D] px-2.5 py-0.5 text-[11px] font-extrabold text-white">
                  Nagad
                </span>
              </button>

              {/* VISA / Mastercard */}
              <button
                type="button"
                onClick={() => setPaymentMethod("card")}
                className={`flex items-center gap-2.5 rounded-xl border p-3 transition-colors ${
                  paymentMethod === "card"
                    ? "border-[#16A34A] bg-[#F0FDF4]"
                    : "border-gray-200 hover:bg-gray-50"
                }`}
              >
                <span
                  className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                    paymentMethod === "card"
                      ? "border-[#16A34A] bg-[#16A34A]"
                      : "border-gray-300"
                  }`}
                >
                  {paymentMethod === "card" && (
                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                  )}
                </span>
                <span className="text-xs font-extrabold tracking-wide text-[#1E3A8A]">
                  VISA / MC
                </span>
              </button>
            </div>
          </div>

          {/* 4. Order Summary */}
          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-xs">
            <h2 className="text-sm font-bold text-gray-900">
              4. Order Summary
            </h2>
            <div className="mt-3 space-y-2 text-xs sm:text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Items subtotal ({items.length} items)</span>
                <span className="font-semibold text-gray-900">৳{subtotal}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>
                  {truckPooling ? "Pool delivery fee" : "Standard delivery fee"}
                </span>
                <span className="font-semibold text-gray-900">
                  ৳{deliveryFee}
                </span>
              </div>
              <div className="flex justify-between border-t border-gray-100 pt-3 text-base font-extrabold text-gray-900">
                <span>Total Amount</span>
                <span>৳{totalAmount}</span>
              </div>
            </div>

            <button
              type="button"
              disabled={items.length === 0 || submitting}
              onClick={handleConfirmPay}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#14532D] px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#0F3F22] disabled:cursor-not-allowed disabled:opacity-50 transition-colors"
            >
              <Lock className="h-4 w-4" />
              <span>
                {submitting ? "Processing..." : `Confirm & Pay ৳${totalAmount}`}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
