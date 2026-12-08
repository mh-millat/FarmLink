import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ChevronRight,
  Leaf,
  Tractor,
  ShieldCheck,
  Handshake,
} from "lucide-react";
import { CROPS } from "@/lib/mock-data";
import CropCard from "@/components/CropCard";
import HomeRightSidebar from "@/components/HomeRightSidebar";

export default function HomePage() {
  const popularCrops = CROPS.filter((crop) => crop.isPopular).slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_330px]">
        {/* Left Main Content Column */}
        <div className="flex flex-col gap-6 min-w-0">
          {/* Farmer Hero Banner */}
          <section className="relative overflow-hidden rounded-2xl border border-green-100 bg-gradient-to-r from-[#E6F4EA] via-[#F0FDF4] to-[#DCFCE7] shadow-sm">
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 items-center">
              {/* Left Text */}
              <div className="md:col-span-7 p-6 sm:p-8 lg:p-10">
                <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-4xl">
                  Grow Together.
                  <br />
                  Prosper Together.
                </h1>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-gray-700">
                  Buy, sell, and get farming services – all in one place for a
                  smarter, greener tomorrow.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <Link
                    href="/marketplace"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#16A34A] px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#15803D] transition-colors"
                  >
                    <span>Explore Marketplace</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/about"
                    className="inline-flex items-center rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-sm font-semibold text-gray-800 shadow-xs hover:bg-gray-50 transition-colors"
                  >
                    Learn More
                  </Link>
                </div>
              </div>

              {/* Right Farmer Image */}
              <div className="md:col-span-5 relative h-56 md:h-full min-h-[240px]">
                <Image
                  src="/images/hero-farmer.jpg"
                  alt="Smiling Bangladeshi farmer holding fresh vegetables"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover object-center"
                />
                <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#EEFBF1] to-transparent hidden md:block" />
              </div>
            </div>
          </section>

          {/* Popular Crops Section */}
          <section>
            <div className="mb-3.5 flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">Popular Crops</h2>
              <Link
                href="/marketplace"
                className="inline-flex items-center gap-0.5 text-xs font-semibold text-[#16A34A] hover:text-[#14532D] transition-colors"
              >
                <span>View All</span>
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {popularCrops.map((crop) => (
                <CropCard key={crop.id} crop={crop} />
              ))}
            </div>
          </section>

          {/* 4-Item Trust / Feature Strip */}
          <section className="grid grid-cols-2 gap-3 rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:grid-cols-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#DCFCE7] text-[#166534]">
                <Leaf className="h-5 w-5" />
              </div>
              <p className="text-xs font-semibold leading-snug text-gray-800">
                Fresh &amp; Local
                <br />
                Products
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#DCFCE7] text-[#166534]">
                <Tractor className="h-5 w-5" />
              </div>
              <p className="text-xs font-semibold leading-snug text-gray-800">
                Farm Services
                <br />
                (On Demand)
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#DCFCE7] text-[#166534]">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <p className="text-xs font-semibold leading-snug text-gray-800">
                Trusted
                <br />
                Community
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#DCFCE7] text-[#166534]">
                <Handshake className="h-5 w-5" />
              </div>
              <p className="text-xs font-semibold leading-snug text-gray-800">
                Support
                <br />
                Farmers
              </p>
            </div>
          </section>
        </div>

        {/* Right Sidebar Column */}
        <HomeRightSidebar />
      </div>
    </div>
  );
}
