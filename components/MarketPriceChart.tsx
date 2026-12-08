"use client";

import React from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { MARKET_PRICE_TREND } from "@/lib/mock-data";

interface MarketPriceChartProps {
  compact?: boolean;
  dataKey?: "rice" | "tomato" | "potato";
}

export default function MarketPriceChart({
  compact = false,
  dataKey = "rice",
}: MarketPriceChartProps) {
  return (
    <div className={compact ? "h-28 w-full" : "h-72 w-full"}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={MARKET_PRICE_TREND}
          margin={
            compact
              ? { top: 4, right: 4, left: 4, bottom: 0 }
              : { top: 10, right: 16, left: 0, bottom: 0 }
          }
        >
          <defs>
            <linearGradient id="farmlinkGreenGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#16A34A" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#16A34A" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          {!compact && <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />}
          {!compact && (
            <XAxis
              dataKey="month"
              tick={{ fontSize: 12, fill: "#6B7280" }}
              axisLine={false}
              tickLine={false}
            />
          )}
          {!compact && (
            <YAxis
              tick={{ fontSize: 12, fill: "#6B7280" }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `৳${v}`}
            />
          )}
          <Tooltip
            contentStyle={{
              backgroundColor: "#FFFFFF",
              borderColor: "#E5E7EB",
              borderRadius: "8px",
              fontSize: "12px",
            }}
            formatter={(value) => [`৳${value}/kg`, "Price"]}
          />
          <Area
            type="monotone"
            dataKey={dataKey}
            stroke="#16A34A"
            strokeWidth={2}
            fill="url(#farmlinkGreenGrad)"
            dot={compact ? false : { r: 3, fill: "#16A34A" }}
            activeDot={{ r: 5, fill: "#14532D" }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
