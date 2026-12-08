"use client";

import React from "react";
import Link from "next/link";
import { Users, Sprout, BadgeCheck, ArrowLeft } from "lucide-react";
import { FarmLinkLogo } from "@/components/Navbar";

const MEMBERS = [
  { name: "Mohammad Karim", district: "Bogura", crops: 4, volumeKg: 1850, verified: true },
  { name: "Amena Begum", district: "Bogura", crops: 3, volumeKg: 920, verified: true },
  { name: "Nurul Huda", district: "Bogura", crops: 2, volumeKg: 640, verified: true },
];

export default function OrganizationDashboardPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      <div className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm lg:flex-row min-h-[540px]">
        <aside className="w-full shrink-0 bg-[#14532D] text-white lg:w-60 p-5 flex flex-col justify-between">
          <div>
            <FarmLinkLogo light />
            <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-green-200">
              Cooperative Admin
            </p>
            <div className="mt-4 flex items-center gap-2 rounded-lg bg-[#166534] px-3 py-2 text-xs font-semibold text-white">
              <Users className="h-4 w-4" />
              <span>Member Farmers</span>
            </div>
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
          <div>
            <h1 className="text-xl font-extrabold text-gray-900">
              Bogura Krishok Samobay Samity
            </h1>
            <p className="text-xs text-gray-500">
              Reg: BD-COOP-2026-041 • Verified Agricultural Cooperative
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-xs">
              <p className="text-xs text-gray-500">Member Farmers</p>
              <p className="mt-1 text-xl font-extrabold text-gray-900">42</p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-xs">
              <p className="text-xs text-gray-500">Pooled Harvest</p>
              <p className="mt-1 text-xl font-extrabold text-gray-900">
                12,400 kg
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-xs">
              <p className="text-xs text-gray-500">Active Bulk Bids</p>
              <p className="mt-1 text-xl font-extrabold text-gray-900">6</p>
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-xs">
            <h2 className="mb-3 text-sm font-bold text-gray-900">
              Cooperative Farmers
            </h2>
            <div className="divide-y divide-gray-100">
              {MEMBERS.map((m) => (
                <div
                  key={m.name}
                  className="flex items-center justify-between py-3 text-xs sm:text-sm"
                >
                  <div className="flex items-center gap-2.5">
                    <Sprout className="h-4 w-4 text-[#16A34A]" />
                    <div>
                      <p className="font-bold text-gray-900 flex items-center gap-1">
                        {m.name}
                        {m.verified && (
                          <BadgeCheck className="h-3.5 w-3.5 text-[#16A34A]" />
                        )}
                      </p>
                      <p className="text-xs text-gray-500">{m.district}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-900">{m.volumeKg} kg</p>
                    <p className="text-xs text-gray-500">{m.crops} listings</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
