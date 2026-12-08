"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  BadgeCheck,
  MapPin,
  Home,
  Warehouse,
  Mic,
  Bell,
  MessageSquare,
  ShieldCheck,
  Award,
  CheckSquare,
} from "lucide-react";
import { fetchProfile, updateProfilePreferences } from "@/lib/api";

export default function ProfilePage() {
  const [name, setName] = useState("Mohammad Karim");
  const [division, setDivision] = useState("Dhaka Division, Bangladesh");
  const [homeAddress, setHomeAddress] = useState(
    "14/2 Vekunda Road, Bogura, Bangladesh"
  );
  const [warehouseAddress, setWarehouseAddress] = useState(
    "Basundhara Truck Stand, Dhaka, Bangladesh"
  );
  const [bengaliVoice, setBengaliVoice] = useState(true);
  const [harvestAlerts, setHarvestAlerts] = useState(true);
  const [marketPriceSms, setMarketPriceSms] = useState(true);

  useEffect(() => {
    fetchProfile().then((p) => {
      if (!p) return;
      if (p.name) setName(p.name);
      if (p.division) setDivision(p.division);
      if (p.homeAddress) setHomeAddress(p.homeAddress);
      if (p.warehouseAddress) setWarehouseAddress(p.warehouseAddress);
      if (typeof p.bengaliVoiceMode === "boolean")
        setBengaliVoice(p.bengaliVoiceMode);
      if (typeof p.harvestAlerts === "boolean")
        setHarvestAlerts(p.harvestAlerts);
      if (typeof p.marketPriceSms === "boolean")
        setMarketPriceSms(p.marketPriceSms);
    });
  }, []);

  const togglePreference = (
    key: "bengaliVoiceMode" | "harvestAlerts" | "marketPriceSms",
    nextVal: boolean
  ) => {
    if (key === "bengaliVoiceMode") setBengaliVoice(nextVal);
    if (key === "harvestAlerts") setHarvestAlerts(nextVal);
    if (key === "marketPriceSms") setMarketPriceSms(nextVal);
    updateProfilePreferences({ [key]: nextVal }).catch(() => {});
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 space-y-5">
      {/* Top User Header Card */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-xs sm:p-6">
        <div className="flex items-center gap-4">
          <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-[#16A34A]/40">
            <Image
              src="/images/hero-farmer.jpg"
              alt="Mohammad Karim"
              fill
              sizes="64px"
              className="object-cover"
            />
          </div>
          <div>
            <h1 className="text-lg font-extrabold text-gray-900 sm:text-xl">
              {name}
            </h1>
            <div className="mt-0.5 flex items-center gap-1.5 text-xs font-semibold text-[#16A34A]">
              <BadgeCheck className="h-4 w-4" />
              <span>Verified Farmer</span>
            </div>
            <div className="mt-0.5 flex items-center gap-1 text-xs text-gray-500">
              <MapPin className="h-3.5 w-3.5 text-gray-400" />
              <span>{division}</span>
            </div>
          </div>
        </div>

        <div className="text-left sm:text-right">
          <p className="text-xs font-medium text-gray-500">Subscription</p>
          <span className="mt-1 inline-flex items-center rounded-full bg-[#DCFCE7] px-3.5 py-1 text-xs font-bold text-[#166534]">
            Farmer Pro - Active
          </span>
        </div>
      </div>

      {/* Middle 2-Column Grid: Saved Addresses + Farming Preferences */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {/* Saved Addresses */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-xs">
          <h2 className="text-sm font-bold text-gray-900">Saved Addresses</h2>
          <div className="mt-4 space-y-3.5">
            <div className="flex items-start gap-3 rounded-xl border border-gray-100 bg-gray-50/70 p-3.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#DCFCE7] text-[#166534]">
                <Home className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs sm:text-sm font-bold text-gray-900">
                  Home Farm
                </p>
                <p className="text-xs text-gray-500">{homeAddress}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-xl border border-gray-100 bg-gray-50/70 p-3.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#DCFCE7] text-[#166534]">
                <Warehouse className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs sm:text-sm font-bold text-gray-900">
                  Dhaka Warehouse
                </p>
                <p className="text-xs text-gray-500">{warehouseAddress}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Farming Preferences */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-xs">
          <h2 className="text-sm font-bold text-gray-900">
            Farming Preferences
          </h2>
          <div className="mt-4 divide-y divide-gray-100">
            <div className="flex items-center justify-between py-3">
              <div className="flex items-center gap-3">
                <Mic className="h-4 w-4 text-[#16A34A]" />
                <span className="text-xs sm:text-sm font-semibold text-gray-800">
                  Bengali Voice Mode
                </span>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={bengaliVoice}
                onClick={() =>
                  togglePreference("bengaliVoiceMode", !bengaliVoice)
                }
                className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full transition-colors ${
                  bengaliVoice ? "bg-[#16A34A]" : "bg-gray-300"
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-4 w-4 translate-y-0.5 rounded-full bg-white shadow transition-transform ${
                    bengaliVoice ? "translate-x-4" : "translate-x-0.5"
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between py-3">
              <div className="flex items-center gap-3">
                <Bell className="h-4 w-4 text-[#16A34A]" />
                <span className="text-xs sm:text-sm font-semibold text-gray-800">
                  Harvest Alerts
                </span>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={harvestAlerts}
                onClick={() => togglePreference("harvestAlerts", !harvestAlerts)}
                className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full transition-colors ${
                  harvestAlerts ? "bg-[#16A34A]" : "bg-gray-300"
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-4 w-4 translate-y-0.5 rounded-full bg-white shadow transition-transform ${
                    harvestAlerts ? "translate-x-4" : "translate-x-0.5"
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between py-3">
              <div className="flex items-center gap-3">
                <MessageSquare className="h-4 w-4 text-[#16A34A]" />
                <span className="text-xs sm:text-sm font-semibold text-gray-800">
                  Market Price SMS
                </span>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={marketPriceSms}
                onClick={() =>
                  togglePreference("marketPriceSms", !marketPriceSms)
                }
                className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full transition-colors ${
                  marketPriceSms ? "bg-[#16A34A]" : "bg-gray-300"
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-4 w-4 translate-y-0.5 rounded-full bg-white shadow transition-transform ${
                    marketPriceSms ? "translate-x-4" : "translate-x-0.5"
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom: My Badges & Statistics */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-xs">
        <h2 className="text-sm font-bold text-gray-900">
          My Badges &amp; Statistics
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="flex items-center gap-3 rounded-xl border border-gray-100 bg-[#F0FDF4]/60 p-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#16A34A] shadow-2xs">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs sm:text-sm font-bold text-gray-900">
                Trusted Seller
              </p>
              <p className="text-[11px] text-gray-500">
                Rated 4.8+ across 128+ orders
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-gray-100 bg-[#F0FDF4]/60 p-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#16A34A] shadow-2xs">
              <Award className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs sm:text-sm font-bold text-gray-900">
                Grade A Certified
              </p>
              <p className="text-[11px] text-gray-500">
                AI-verified standard quality
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-gray-100 bg-[#F0FDF4]/60 p-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#16A34A] shadow-2xs">
              <CheckSquare className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs sm:text-sm font-bold text-gray-900">
                124 Orders Fulfilled
              </p>
              <p className="text-[11px] text-gray-500">
                99% on-time dispatch rate
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
