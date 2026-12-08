"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { User, Mail, Lock, MapPin, ArrowRight } from "lucide-react";
import { FarmLinkLogo } from "@/components/Navbar";
import { registerUser } from "@/lib/api";

const ROLES = [
  { value: "FARMER", label: "Farmer (Sell Crops)" },
  { value: "BUYER", label: "Buyer (Purchase Produce)" },
  { value: "DELIVERY_PARTNER", label: "Delivery Partner (Truck Pooling)" },
  { value: "ORGANIZATION_ADMIN", label: "Cooperative / Organization" },
];

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [district, setDistrict] = useState("Bogura");
  const [role, setRole] = useState("FARMER");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await registerUser({ name, email, password, role, district });
      router.push("/profile");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto flex max-w-md flex-col justify-center px-4 py-10 sm:px-6">
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col items-center text-center">
          <FarmLinkLogo />
          <h1 className="mt-4 text-xl font-extrabold text-gray-900">
            Create your FarmLink Account
          </h1>
          <p className="mt-1 text-xs text-gray-500">
            Join Bangladesh&apos;s verified agricultural marketplace
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-3.5">
          <div>
            <label className="block text-xs font-semibold text-gray-700">
              Full Name
            </label>
            <div className="mt-1 flex items-center rounded-xl border border-gray-300 bg-gray-50 px-3 py-2 focus-within:border-[#16A34A] focus-within:bg-white">
              <User className="h-4 w-4 text-gray-400" />
              <input
                type="text"
                required
                placeholder="Mohammad Karim"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="ml-2 w-full bg-transparent text-sm text-gray-900 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700">
              Email Address
            </label>
            <div className="mt-1 flex items-center rounded-xl border border-gray-300 bg-gray-50 px-3 py-2 focus-within:border-[#16A34A] focus-within:bg-white">
              <Mail className="h-4 w-4 text-gray-400" />
              <input
                type="email"
                required
                placeholder="karim@farmlink.bd"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="ml-2 w-full bg-transparent text-sm text-gray-900 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-gray-700">
                Account Role
              </label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="mt-1 w-full rounded-xl border border-gray-300 bg-gray-50 px-3 py-2 text-xs font-medium text-gray-900 focus:border-[#16A34A] focus:bg-white focus:outline-none"
              >
                {ROLES.map((r) => (
                  <option key={r.value} value={r.value}>
                    {r.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700">
                District
              </label>
              <div className="mt-1 flex items-center rounded-xl border border-gray-300 bg-gray-50 px-3 py-2 focus-within:border-[#16A34A] focus-within:bg-white">
                <MapPin className="h-4 w-4 text-gray-400 shrink-0" />
                <input
                  type="text"
                  required
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="ml-1.5 w-full bg-transparent text-xs text-gray-900 focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700">
              Password
            </label>
            <div className="mt-1 flex items-center rounded-xl border border-gray-300 bg-gray-50 px-3 py-2 focus-within:border-[#16A34A] focus-within:bg-white">
              <Lock className="h-4 w-4 text-gray-400" />
              <input
                type="password"
                required
                minLength={6}
                placeholder="Minimum 6 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="ml-2 w-full bg-transparent text-sm text-gray-900 focus:outline-none"
              />
            </div>
          </div>

          {error && (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-4 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-[#15803D] disabled:opacity-60 transition-colors"
          >
            <span>{loading ? "Creating Account..." : "Create Account"}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        <p className="mt-5 text-center text-xs text-gray-600">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-bold text-[#16A34A] hover:underline"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
