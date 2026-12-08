import Link from "next/link";
import { Leaf, ShieldCheck, Users, Truck } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-10">
        <div className="inline-flex items-center gap-2 rounded-full bg-[#DCFCE7] px-3 py-1 text-xs font-semibold text-[#166534]">
          <Leaf className="h-3.5 w-3.5" />
          <span>Together for a Greener Bangladesh</span>
        </div>
        <h1 className="mt-3 text-3xl font-extrabold text-gray-900">
          About FarmLink
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-gray-600">
          FarmLink is a digital agricultural ecosystem built for Bangladesh. We empower farmers to sell AI-graded produce directly to households, restaurants, and bulk buyers at transparent mandi prices—reducing middleman losses and lowering transport costs through Shared Truck Pooling.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-gray-100 bg-[#F0FDF4] p-4">
            <ShieldCheck className="h-6 w-6 text-[#16A34A]" />
            <h2 className="mt-2 text-sm font-bold text-gray-900">
              AI Quality Verification
            </h2>
            <p className="mt-1 text-xs text-gray-600">
              Every listing is graded (Grade A/B) for buyer confidence and farmer premium pricing.
            </p>
          </div>
          <div className="rounded-xl border border-gray-100 bg-[#F0FDF4] p-4">
            <Truck className="h-6 w-6 text-[#16A34A]" />
            <h2 className="mt-2 text-sm font-bold text-gray-900">
              Shared Truck Pooling
            </h2>
            <p className="mt-1 text-xs text-gray-600">
              Consolidated district routes cut delivery costs for both farmers and buyers.
            </p>
          </div>
          <div className="rounded-xl border border-gray-100 bg-[#F0FDF4] p-4">
            <Users className="h-6 w-6 text-[#16A34A]" />
            <h2 className="mt-2 text-sm font-bold text-gray-900">
              Direct Farmer Support
            </h2>
            <p className="mt-1 text-xs text-gray-600">
              Bengali voice input (bn-BD), daily price alerts, and local cooperative support.
            </p>
          </div>
        </div>

        <div className="mt-8">
          <Link
            href="/marketplace"
            className="inline-flex rounded-lg bg-[#16A34A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#15803D]"
          >
            Explore Marketplace
          </Link>
        </div>
      </div>
    </div>
  );
}
