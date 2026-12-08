import { Phone, Mail, HelpCircle } from "lucide-react";

export default function HelpPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex items-center gap-2 text-[#16A34A]">
          <HelpCircle className="h-5 w-5" />
          <span className="text-xs font-bold uppercase tracking-wider">
            Support Center
          </span>
        </div>
        <h1 className="mt-2 text-2xl font-extrabold text-gray-900">
          How can we help you?
        </h1>
        <p className="mt-1 text-sm text-gray-600">
          Reach out to our Dhaka support desk for order tracking, farmer onboarding, or SSLCommerz/bKash payment assistance.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-gray-200 bg-[#F0FDF4] p-4">
            <Phone className="h-5 w-5 text-[#16A34A]" />
            <h2 className="mt-2 text-sm font-bold text-gray-900">
              Farmer Helpline (Bangla &amp; English)
            </h2>
            <p className="mt-1 text-xs text-gray-600">
              +880 1700-000000 (Daily 8:00 AM – 8:00 PM)
            </p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-[#F0FDF4] p-4">
            <Mail className="h-5 w-5 text-[#16A34A]" />
            <h2 className="mt-2 text-sm font-bold text-gray-900">Email Support</h2>
            <p className="mt-1 text-xs text-gray-600">support@farmlink.bd</p>
          </div>
        </div>
      </div>
    </div>
  );
}
