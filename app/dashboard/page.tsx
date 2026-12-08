"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  LayoutGrid,
  Sprout,
  Package,
  Boxes,
  BarChart3,
  TrendingUp,
  Mic,
  ShieldCheck,
  CheckCircle2,
  Plus,
} from "lucide-react";
import { FarmLinkLogo } from "@/components/Navbar";
import MarketPriceChart from "@/components/MarketPriceChart";
import { CROPS } from "@/lib/mock-data";

type DashboardTab = "overview" | "crops" | "orders" | "bulk";

const MOCK_ORDERS = [
  {
    id: "ORD-1042",
    buyer: "Karwan Bazar Fresh Mart",
    crop: "Organic Rice (50 kg)",
    total: 3000,
    status: "Pending Dispatch",
    pooled: true,
  },
  {
    id: "ORD-1041",
    buyer: "Gulshan Green Grocer",
    crop: "Fresh Tomato (30 kg)",
    total: 1350,
    status: "In Transit",
    pooled: true,
  },
  {
    id: "ORD-1039",
    buyer: "Dhanmondi Co-op",
    crop: "Potato (100 kg)",
    total: 3000,
    status: "Delivered",
    pooled: false,
  },
];

const MOCK_BULK_DEMAND = [
  {
    id: "BD-201",
    buyer: "Chaldal Procurement Hub",
    crop: "Miniket Organic Rice",
    qty: "2,500 kg",
    targetPrice: "৳58/kg",
    deadline: "Dec 15, 2026",
  },
  {
    id: "BD-202",
    buyer: "Agora Superstores Dhaka",
    crop: "Grade A Fresh Tomato",
    qty: "800 kg",
    targetPrice: "৳44/kg",
    deadline: "Dec 12, 2026",
  },
];

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<DashboardTab>("overview");
  const [voiceListening, setVoiceListening] = useState(false);
  const [voiceText, setVoiceText] = useState<string>(
    "বগুড়া থেকে ৫০ কেজি মিনিকেট চাল, দাম ৬০ টাকা কেজি"
  );

  const handleVoiceDemo = () => {
    setVoiceListening(true);
    setTimeout(() => {
      setVoiceText("বগুড়া থেকে ৫০ কেজি অর্গানিক মিনিকেট চাল — গ্রেড A, ৳৬০/কেজি");
      setVoiceListening(false);
    }, 1000);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      <div className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm lg:flex-row min-h-[640px]">
        {/* Dark Forest-Green Left Sidebar */}
        <aside className="w-full shrink-0 bg-[#14532D] text-white lg:w-60">
          <div className="border-b border-white/10 px-5 py-5">
            <FarmLinkLogo light />
          </div>

          <nav className="flex flex-row gap-1 overflow-x-auto p-3 lg:flex-col lg:gap-1.5">
            <button
              type="button"
              onClick={() => setActiveTab("overview")}
              className={`flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                activeTab === "overview"
                  ? "bg-[#166534] text-white shadow-xs"
                  : "text-green-100/80 hover:bg-white/10 hover:text-white"
              }`}
            >
              <LayoutGrid className="h-4 w-4 shrink-0" />
              <span>Overview</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("crops")}
              className={`flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                activeTab === "crops"
                  ? "bg-[#166534] text-white shadow-xs"
                  : "text-green-100/80 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Sprout className="h-4 w-4 shrink-0" />
              <span>My Crops</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("orders")}
              className={`flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                activeTab === "orders"
                  ? "bg-[#166534] text-white shadow-xs"
                  : "text-green-100/80 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Package className="h-4 w-4 shrink-0" />
              <span>Orders</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("bulk")}
              className={`flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                activeTab === "bulk"
                  ? "bg-[#166534] text-white shadow-xs"
                  : "text-green-100/80 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Boxes className="h-4 w-4 shrink-0" />
              <span>Bulk Demand</span>
            </button>

            <Link
              href="/market-prices"
              className="flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-xs font-semibold whitespace-nowrap text-green-100/80 hover:bg-white/10 hover:text-white transition-colors"
            >
              <BarChart3 className="h-4 w-4 shrink-0" />
              <span>Market Prices</span>
            </Link>
          </nav>
        </aside>

        {/* Main Dashboard Content */}
        <div className="flex-1 bg-[#F4F8F4] p-5 sm:p-7">
          {activeTab === "overview" && (
            <div className="space-y-5">
              {/* Top 3 KPI Cards */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="flex items-center gap-3.5 rounded-xl border border-gray-200 bg-white p-4 shadow-xs">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#16A34A]">
                    <TrendingUp className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-gray-500">
                      Total Sales
                    </p>
                    <p className="mt-0.5 text-xl font-extrabold text-gray-900">
                      ৳48,500
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 rounded-xl border border-gray-200 bg-white p-4 shadow-xs">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#16A34A]">
                    <Sprout className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-gray-500">
                      Active Crops
                    </p>
                    <p className="mt-0.5 text-xl font-extrabold text-gray-900">
                      12
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 rounded-xl border border-gray-200 bg-white p-4 shadow-xs">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#16A34A]">
                    <Package className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-gray-500">
                      Pending Orders
                    </p>
                    <p className="mt-0.5 text-xl font-extrabold text-gray-900">
                      5
                    </p>
                  </div>
                </div>
              </div>

              {/* Market Price Trend Chart */}
              <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-xs">
                <div className="mb-3 flex items-center justify-between">
                  <h2 className="text-sm font-bold text-gray-900">
                    Market Price Trend (Rice &amp; Tomatoes)
                  </h2>
                  <Link
                    href="/market-prices"
                    className="text-xs font-semibold text-[#16A34A] hover:underline"
                  >
                    Full Report →
                  </Link>
                </div>
                <MarketPriceChart dataKey="rice" />
              </div>

              {/* Bottom 2 Smart Feature Cards */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {/* Bengali Voice Input Card */}
                <div className="flex items-center justify-between gap-3 rounded-xl border border-gray-200 bg-white p-4 shadow-xs">
                  <div className="flex items-center gap-3 min-w-0">
                    <button
                      type="button"
                      onClick={handleVoiceDemo}
                      aria-label="Activate Bengali Voice Input"
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors ${
                        voiceListening
                          ? "bg-[#16A34A] text-white animate-pulse"
                          : "bg-[#DCFCE7] text-[#166534] hover:bg-[#16A34A] hover:text-white"
                      }`}
                    >
                      <Mic className="h-5 w-5" />
                    </button>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-gray-900">
                        Bengali Voice Input
                      </p>
                      <p className="text-xs text-gray-500">(bn-BD)</p>
                      <p className="mt-1 truncate text-[11px] text-[#14532D] font-medium">
                        &ldquo;{voiceText}&rdquo;
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleVoiceDemo}
                    className="shrink-0 rounded-lg border border-green-200 bg-[#F0FDF4] px-3 py-1.5 text-xs font-semibold text-[#166534] hover:bg-[#DCFCE7]"
                  >
                    {voiceListening ? "Listening..." : "Speak"}
                  </button>
                </div>

                {/* AI Grade A Quality Card */}
                <div className="flex items-center justify-between gap-3 rounded-xl border border-gray-200 bg-white p-4 shadow-xs">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#166534]">
                      <ShieldCheck className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-900">
                        AI Grade A Quality
                      </p>
                      <p className="text-xs text-gray-500">
                        Crop Grading Engine • 94% Confidence
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#DCFCE7] px-3 py-1 text-xs font-bold text-[#166534]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Verified
                  </span>
                </div>
              </div>
            </div>
          )}

          {activeTab === "crops" && (
            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-xs">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-base font-bold text-gray-900">
                  My Listed Crops
                </h2>
                <button
                  type="button"
                  onClick={() => setActiveTab("overview")}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#16A34A] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#15803D]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Crop (Phase 3)
                </button>
              </div>
              <div className="divide-y divide-gray-100">
                {CROPS.slice(0, 5).map((c) => (
                  <div
                    key={c.id}
                    className="flex flex-wrap items-center justify-between gap-3 py-3 text-xs sm:text-sm"
                  >
                    <div>
                      <p className="font-bold text-gray-900">{c.name}</p>
                      <p className="text-xs text-gray-500">
                        {c.district} • {c.availableQtyKg} {c.unit} available
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-xs font-semibold text-[#166534]">
                        {c.grade}
                      </span>
                      <span className="font-bold text-gray-900">
                        ৳{c.price}/{c.unit}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "orders" && (
            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-xs">
              <h2 className="mb-4 text-base font-bold text-gray-900">
                Recent Orders
              </h2>
              <div className="divide-y divide-gray-100">
                {MOCK_ORDERS.map((ord) => (
                  <div
                    key={ord.id}
                    className="flex flex-wrap items-center justify-between gap-3 py-3 text-xs sm:text-sm"
                  >
                    <div>
                      <p className="font-bold text-gray-900">
                        {ord.id} — {ord.crop}
                      </p>
                      <p className="text-xs text-gray-500">
                        Buyer: {ord.buyer}{" "}
                        {ord.pooled ? "• Shared Truck Pool" : ""}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="rounded-full bg-green-50 px-2.5 py-0.5 text-xs font-semibold text-[#166534]">
                        {ord.status}
                      </span>
                      <span className="font-bold text-gray-900">
                        ৳{ord.total}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "bulk" && (
            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-xs">
              <h2 className="mb-4 text-base font-bold text-gray-900">
                Open Bulk Demand Requests
              </h2>
              <div className="space-y-3">
                {MOCK_BULK_DEMAND.map((req) => (
                  <div
                    key={req.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-gray-200 bg-[#F0FDF4]/60 p-4"
                  >
                    <div>
                      <p className="text-sm font-bold text-gray-900">
                        {req.crop} ({req.qty})
                      </p>
                      <p className="text-xs text-gray-600">
                        {req.buyer} • Target: {req.targetPrice} • Deadline:{" "}
                        {req.deadline}
                      </p>
                    </div>
                    <span className="rounded-lg bg-[#16A34A] px-3.5 py-1.5 text-xs font-semibold text-white">
                      Place Bid (Phase 4)
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
