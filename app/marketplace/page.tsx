"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, Sparkles } from "lucide-react";
import { CROPS, type CropItem } from "@/lib/mock-data";
import { fetchCrops } from "@/lib/api";
import CropCard from "@/components/CropCard";

const CATEGORIES = [
  "All",
  "Grains & Rice",
  "Vegetables",
  "Fruits",
  "Spices & Pulses",
] as const;

function MarketplaceContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";

  const [crops, setCrops] = useState<CropItem[]>(CROPS);
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<string>("All");
  const [grade, setGrade] = useState<string>("All");
  const [sortBy, setSortBy] = useState<string>("popular");

  useEffect(() => {
    fetchCrops().then((data) => setCrops(data));
  }, []);

  const filteredCrops = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = crops.filter((crop) => {
      const matchesQuery =
        !q ||
        crop.name.toLowerCase().includes(q) ||
        crop.bengaliName.toLowerCase().includes(q) ||
        crop.district.toLowerCase().includes(q) ||
        crop.farmerName.toLowerCase().includes(q);
      const matchesCategory =
        category === "All" || crop.category === category;
      const matchesGrade = grade === "All" || crop.grade === grade;
      return matchesQuery && matchesCategory && matchesGrade;
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.price - a.price);
    }
    if (sortBy === "rating") {
      return [...list].sort((a, b) => b.rating - a.rating);
    }
    return list;
  }, [crops, query, category, grade, sortBy]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      {/* Header Banner */}
      <div className="mb-6 rounded-2xl border border-green-100 bg-gradient-to-r from-[#14532D] to-[#166534] p-6 text-white shadow-sm">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-green-100">
              <Sparkles className="h-3.5 w-3.5" />
              <span>AI-Graded Direct Farm Produce</span>
            </div>
            <h1 className="mt-2 text-2xl font-bold sm:text-3xl">
              FarmLink Marketplace
            </h1>
            <p className="mt-1 text-sm text-green-100/90">
              Buy verified Grade A &amp; B crops directly from Bangladeshi farmers at fair mandi prices.
            </p>
          </div>

          <div className="flex items-center rounded-xl bg-white px-3.5 py-2 text-gray-800 shadow-sm md:w-80">
            <Search className="h-4 w-4 text-gray-400 shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search crop, district, or farmer..."
              className="ml-2 w-full bg-transparent text-sm focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="mb-6 flex flex-col gap-3 rounded-xl border border-gray-200 bg-white p-4 shadow-xs lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                category === cat
                  ? "bg-[#16A34A] text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-green-50 hover:text-[#14532D]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1.5 text-xs text-gray-600">
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#16A34A]" />
            <span>Grade:</span>
            <select
              value={grade}
              onChange={(e) => setGrade(e.target.value)}
              className="rounded-lg border border-gray-200 bg-gray-50 px-2.5 py-1.5 text-xs font-medium text-gray-800 focus:border-[#16A34A] focus:outline-none"
            >
              <option value="All">All Grades</option>
              <option value="Grade A">Grade A Only</option>
              <option value="Grade B">Grade B Only</option>
            </select>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-gray-600">
            <span>Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-lg border border-gray-200 bg-gray-50 px-2.5 py-1.5 text-xs font-medium text-gray-800 focus:border-[#16A34A] focus:outline-none"
            >
              <option value="popular">Popular</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <p className="mb-4 text-xs font-medium text-gray-500">
        Showing {filteredCrops.length} {filteredCrops.length === 1 ? "crop" : "crops"}
      </p>

      {/* Crop Grid */}
      {filteredCrops.length === 0 ? (
        <div className="rounded-xl border border-gray-200 bg-white p-12 text-center shadow-xs">
          <p className="text-sm font-semibold text-gray-800">
            No crops match your current filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("All");
              setGrade("All");
            }}
            className="mt-3 rounded-lg bg-[#16A34A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#15803D]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filteredCrops.map((crop) => (
            <CropCard key={crop.id} crop={crop} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function MarketplacePage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-12 text-center text-sm text-gray-500">
          Loading marketplace...
        </div>
      }
    >
      <MarketplaceContent />
    </Suspense>
  );
}
