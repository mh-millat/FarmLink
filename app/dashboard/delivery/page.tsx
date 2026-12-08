"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Truck, MapPin, CheckCircle2, Clock, ArrowLeft } from "lucide-react";
import { FarmLinkLogo } from "@/components/Navbar";

const POOLS = [
  {
    id: "pool-1",
    route: "Bogura -> Dhaka (Karwan Bazar)",
    departure: "Tomorrow, 06:00 AM",
    capacityKg: 5000,
    bookedKg: 3400,
    ordersCount: 14,
    status: "OPEN",
  },
  {
    id: "pool-2",
    route: "Rajshahi -> Dhaka (Jatrabari)",
    departure: "Tomorrow, 05:30 AM",
    capacityKg: 4000,
    bookedKg: 3900,
    ordersCount: 11,
    status: "DISPATCHED",
  },
];

export default function DeliveryDashboardPage() {
  const [pools, setPools] = useState(POOLS);

  const markDispatched = (id: string) => {
    setPools((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status: "DISPATCHED" } : p))
    );
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      <div className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm lg:flex-row min-h-[540px]">
        <aside className="w-full shrink-0 bg-[#14532D] text-white lg:w-60 p-5 flex flex-col justify-between">
          <div>
            <FarmLinkLogo light />
            <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-green-200">
              Delivery Partner
            </p>
            <Link
              href="/dashboard"
              className="mt-4 flex items-center gap-2 rounded-lg bg-[#166534] px-3 py-2 text-xs font-semibold text-white"
            >
              <Truck className="h-4 w-4" />
              <span>Shipment Pools</span>
            </Link>
          </div>
          <Link
            href="/dashboard"
            className="mt-6 inline-flex items-center gap-1.5 text-xs text-green-100 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Overview
          </Link>
        </aside>

        <div className="flex-1 bg-[#F4F8F4] p-5 sm:p-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-xl font-extrabold text-gray-900">
                Shared Truck Pooling &amp; Dispatch
              </h1>
              <p className="text-xs text-gray-500">
                Jamuna Cold-Chain Logistics • Active District Corridors
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {pools.map((pool) => (
              <div
                key={pool.id}
                className="rounded-xl border border-gray-200 bg-white p-5 shadow-xs space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2 text-sm font-bold text-gray-900">
                    <MapPin className="h-4 w-4 text-[#16A34A]" />
                    <span>{pool.route}</span>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                      pool.status === "OPEN"
                        ? "bg-[#DCFCE7] text-[#166534]"
                        : "bg-blue-100 text-blue-800"
                    }`}
                  >
                    {pool.status}
                  </span>
                </div>

                <div className="flex items-center gap-4 text-xs text-gray-600">
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {pool.departure}
                  </span>
                  <span>{pool.ordersCount} pooled orders</span>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-medium text-gray-600 mb-1">
                    <span>Truck Load</span>
                    <span>
                      {pool.bookedKg} / {pool.capacityKg} kg
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-gray-100 overflow-hidden">
                    <div
                      className="h-full bg-[#16A34A] rounded-full"
                      style={{
                        width: `${Math.round(
                          (pool.bookedKg / pool.capacityKg) * 100
                        )}%`,
                      }}
                    />
                  </div>
                </div>

                {pool.status === "OPEN" && (
                  <button
                    type="button"
                    onClick={() => markDispatched(pool.id)}
                    className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#16A34A] py-2 text-xs font-bold text-white hover:bg-[#15803D]"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Mark Pool Dispatched
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
