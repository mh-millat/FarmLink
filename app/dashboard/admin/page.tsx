"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ShieldCheck, Users, BadgeCheck, ArrowLeft } from "lucide-react";
import { FarmLinkLogo } from "@/components/Navbar";

const INITIAL_USERS = [
  {
    id: "u-1",
    name: "Mohammad Karim",
    email: "karim.farmer@farmlink.bd",
    role: "FARMER",
    tier: "FARMER_PRO",
    isVerified: true,
  },
  {
    id: "u-2",
    name: "Kamrul Hasan",
    email: "kamrul@farmlink.bd",
    role: "FARMER",
    tier: "FREE",
    isVerified: false,
  },
  {
    id: "u-3",
    name: "Jamuna Cold-Chain Logistics",
    email: "logistics@farmlink.bd",
    role: "DELIVERY_PARTNER",
    tier: "BUSINESS",
    isVerified: true,
  },
];

export default function AdminDashboardPage() {
  const [users, setUsers] = useState(INITIAL_USERS);

  const toggleVerify = (id: string) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === id ? { ...u, isVerified: !u.isVerified } : u
      )
    );
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      <div className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm lg:flex-row min-h-[540px]">
        <aside className="w-full shrink-0 bg-[#14532D] text-white lg:w-60 p-5 flex flex-col justify-between">
          <div>
            <FarmLinkLogo light />
            <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-green-200">
              Super Admin
            </p>
            <div className="mt-4 flex items-center gap-2 rounded-lg bg-[#166534] px-3 py-2 text-xs font-semibold text-white">
              <ShieldCheck className="h-4 w-4" />
              <span>Platform Control</span>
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
              FarmLink Super Admin Console
            </h1>
            <p className="text-xs text-gray-500">
              Manage user verification, Farmer Pro subscriptions, and platform health
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-xs">
              <p className="text-xs text-gray-500">Total Users</p>
              <p className="mt-1 text-xl font-extrabold text-gray-900">148</p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-xs">
              <p className="text-xs text-gray-500">Active Crop Listings</p>
              <p className="mt-1 text-xl font-extrabold text-gray-900">64</p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-xs">
              <p className="text-xs text-gray-500">Farmer Pro Subscribers</p>
              <p className="mt-1 text-xl font-extrabold text-gray-900">29</p>
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-xs">
            <div className="mb-3 flex items-center gap-2">
              <Users className="h-4 w-4 text-[#16A34A]" />
              <h2 className="text-sm font-bold text-gray-900">
                User Verification &amp; Subscriptions
              </h2>
            </div>

            <div className="divide-y divide-gray-100">
              {users.map((u) => (
                <div
                  key={u.id}
                  className="flex flex-wrap items-center justify-between gap-3 py-3 text-xs sm:text-sm"
                >
                  <div>
                    <p className="font-bold text-gray-900 flex items-center gap-1.5">
                      {u.name}
                      {u.isVerified && (
                        <BadgeCheck className="h-4 w-4 text-[#16A34A]" />
                      )}
                    </p>
                    <p className="text-xs text-gray-500">
                      {u.email} • {u.role} • {u.tier}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleVerify(u.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                      u.isVerified
                        ? "border border-gray-200 bg-gray-50 text-gray-700 hover:bg-gray-100"
                        : "bg-[#16A34A] text-white hover:bg-[#15803D]"
                    }`}
                  >
                    {u.isVerified ? "Revoke Verified" : "Approve Verified"}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
