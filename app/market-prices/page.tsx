"use client";

import React, { useEffect, useState } from "react";
import { TrendingUp, TrendingDown, Minus, MapPin, Calendar } from "lucide-react";
import { MARKET_PRICES, type MarketPriceRecord } from "@/lib/mock-data";
import { fetchMarketPrices } from "@/lib/api";
import MarketPriceChart from "@/components/MarketPriceChart";

export default function MarketPricesPage() {
  const [prices, setPrices] = useState<MarketPriceRecord[]>(MARKET_PRICES);
  const [selectedCrop, setSelectedCrop] = useState<"rice" | "tomato" | "potato">(
    "rice"
  );
  const [districtFilter, setDistrictFilter] = useState<string>("All");

  useEffect(() => {
    fetchMarketPrices().then((data) => setPrices(data));
  }, []);

  const districts = [
    "All",
    ...Array.from(new Set(prices.map((r) => r.district))),
  ];

  const rows =
    districtFilter === "All"
      ? prices
      : prices.filter((r) => r.district === districtFilter);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      {/* Header */}
      <div className="mb-6 flex flex-col gap-3 rounded-2xl border border-green-100 bg-gradient-to-r from-[#14532D] to-[#166534] p-6 text-white shadow-sm md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">
            Bangladesh Daily Market Prices
          </h1>
          <p className="mt-1 text-sm text-green-100/90">
            Transparent wholesale &amp; retail mandi rates to help farmers and buyers agree on fair prices.
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-lg bg-white/15 px-3.5 py-2 text-xs font-medium text-green-50">
          <Calendar className="h-4 w-4" />
          <span>Updated Daily • 08:30 AM BST</span>
        </div>
      </div>

      {/* Price Trend Chart Card */}
      <div className="mb-6 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-base font-bold text-gray-900">
              12-Month Market Price Trend (৳/kg)
            </h2>
            <p className="text-xs text-gray-500">
              Select a staple crop to view seasonal price movement
            </p>
          </div>
          <div className="flex items-center gap-2">
            {(
              [
                { key: "rice", label: "Organic Rice" },
                { key: "tomato", label: "Fresh Tomato" },
                { key: "potato", label: "Potato" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.key}
                type="button"
                onClick={() => setSelectedCrop(opt.key)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  selectedCrop === opt.key
                    ? "bg-[#16A34A] text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-green-50"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <MarketPriceChart dataKey={selectedCrop} />
      </div>

      {/* Daily Mandi Table */}
      <div className="rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden">
        <div className="flex flex-col gap-3 border-b border-gray-100 p-5 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-base font-bold text-gray-900">
            Today&apos;s Mandi Rates
          </h2>
          <div className="flex items-center gap-2 text-xs text-gray-600">
            <MapPin className="h-4 w-4 text-[#16A34A]" />
            <select
              value={districtFilter}
              onChange={(e) => setDistrictFilter(e.target.value)}
              className="rounded-lg border border-gray-200 bg-gray-50 px-3 py-1.5 text-xs font-medium text-gray-800 focus:border-[#16A34A] focus:outline-none"
            >
              {districts.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F0FDF4] text-xs font-semibold uppercase tracking-wider text-[#14532D]">
              <tr>
                <th className="px-5 py-3.5">Crop</th>
                <th className="px-5 py-3.5">Market / District</th>
                <th className="px-5 py-3.5">Wholesale</th>
                <th className="px-5 py-3.5">Retail</th>
                <th className="px-5 py-3.5">24h Change</th>
                <th className="px-5 py-3.5">Updated</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-xs sm:text-sm">
              {rows.map((row) => (
                <tr key={row.id} className="hover:bg-green-50/40 transition-colors">
                  <td className="px-5 py-3.5">
                    <p className="font-bold text-gray-900">{row.cropName}</p>
                    <p className="text-xs text-gray-500">{row.bengaliName}</p>
                  </td>
                  <td className="px-5 py-3.5 text-gray-700">{row.district}</td>
                  <td className="px-5 py-3.5 font-semibold text-gray-900">
                    ৳{row.wholesalePrice}/{row.unit}
                  </td>
                  <td className="px-5 py-3.5 font-semibold text-[#14532D]">
                    ৳{row.retailPrice}/{row.unit}
                  </td>
                  <td className="px-5 py-3.5">
                    {row.changePercent > 0 ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-semibold text-green-800">
                        <TrendingUp className="h-3 w-3" />+{row.changePercent}%
                      </span>
                    ) : row.changePercent < 0 ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-semibold text-red-700">
                        <TrendingDown className="h-3 w-3" />
                        {row.changePercent}%
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-semibold text-gray-600">
                        <Minus className="h-3 w-3" />
                        0.0%
                      </span>
                    )}
                  </td>
                  <td className="px-5 py-3.5 text-xs text-gray-500">
                    {row.updatedAt}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
