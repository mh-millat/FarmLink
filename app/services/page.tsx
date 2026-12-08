import Link from "next/link";
import { Tractor, CloudSun, Mic, Truck } from "lucide-react";

const SERVICES = [
  {
    icon: Tractor,
    title: "Machinery Rental",
    desc: "Book tractors, power tillers, and harvesters on-demand from nearby cooperatives.",
    tag: "Available in Bogura & Rajshahi",
  },
  {
    icon: Truck,
    title: "Shared Truck Pooling",
    desc: "Split cold-chain and cargo truck costs with neighboring farmers to save up to 50% on delivery.",
    tag: "Save ৳50+ per shipment",
  },
  {
    icon: CloudSun,
    title: "Weather & Harvest Alerts",
    desc: "Localized rainfall, humidity, and harvest-readiness alerts tailored to your district.",
    tag: "SMS & In-App",
  },
  {
    icon: Mic,
    title: "Bengali Voice Support",
    desc: "List crops and check daily mandi prices hands-free using natural Bengali (bn-BD) voice commands.",
    tag: "bn-BD Enabled",
  },
];

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="mb-8 rounded-2xl bg-[#14532D] p-6 text-white sm:p-8">
        <h1 className="text-2xl font-bold sm:text-3xl">
          On-Demand Farming Services
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-green-100/90">
          Beyond the marketplace, FarmLink connects Bangladeshi farmers with machinery, shared logistics, and smart advisory services.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {SERVICES.map((svc) => (
          <div
            key={svc.title}
            className="rounded-xl border border-gray-200 bg-white p-6 shadow-xs"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#166534]">
                <svc.icon className="h-5 w-5" />
              </div>
              <span className="rounded-full bg-[#F0FDF4] px-3 py-1 text-xs font-semibold text-[#166534]">
                {svc.tag}
              </span>
            </div>
            <h2 className="mt-4 text-lg font-bold text-gray-900">{svc.title}</h2>
            <p className="mt-1.5 text-sm text-gray-600">{svc.desc}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-xl border border-green-100 bg-[#F0FDF4] p-6 text-center">
        <p className="text-sm font-semibold text-[#14532D]">
          Ready to explore fresh crops or manage your farm?
        </p>
        <div className="mt-3 flex justify-center gap-3">
          <Link
            href="/marketplace"
            className="rounded-lg bg-[#16A34A] px-5 py-2 text-xs font-semibold text-white hover:bg-[#15803D]"
          >
            Browse Marketplace
          </Link>
          <Link
            href="/market-prices"
            className="rounded-lg border border-gray-300 bg-white px-5 py-2 text-xs font-semibold text-gray-800 hover:bg-gray-50"
          >
            View Market Prices
          </Link>
        </div>
      </div>
    </div>
  );
}
