import Link from "next/link";
import { constructMetadata } from "@/lib/seo";
import { getAllLocations } from "@/data/locations";
import {
  MapPin,
  Sun,
  Zap,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Building2,
  PhoneCall,
  Clock,
} from "lucide-react";

export const metadata = constructMetadata({
  title: "Solar Installation Locations in Western UP & Delhi NCR | Adina Solar",
  description:
    "Explore rooftop solar installation services, PVVNL/NPCL net metering, and PM Surya Ghar subsidies across Ghaziabad, Noida, Greater Noida, Meerut, Delhi NCR, and Hapur.",
  path: "/locations",
});

export default function LocationsHubPage() {
  const locationsList = getAllLocations();

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero Header */}
      <section className="bg-linear-to-b from-slate-900 via-slate-800 to-slate-900 text-white py-16 sm:py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#f59e0b_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs sm:text-sm font-medium mb-6">
            <MapPin className="w-4 h-4" />
            <span>Regional Solar EPC Network</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight max-w-4xl mx-auto leading-tight">
            Solar Panel Installation Across <span className="text-amber-400">Western UP & Delhi NCR</span>
          </h1>

          <p className="mt-6 text-base sm:text-lg text-slate-300 max-w-3xl mx-auto">
            Choose your city to explore local DISCOM net-metering procedures (PVVNL, NPCL, BSES), direct government subsidies under PM Surya Ghar Muft Bijli Yojana, and custom ROI calculations.
          </p>

          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl mx-auto text-left">
            <div className="bg-slate-800/80 border border-slate-700/80 rounded-xl p-4">
              <p className="text-2xl font-bold text-amber-400">6+</p>
              <p className="text-xs text-slate-300 mt-1">Regional EPC Hubs</p>
            </div>
            <div className="bg-slate-800/80 border border-slate-700/80 rounded-xl p-4">
              <p className="text-2xl font-bold text-amber-400">₹78,000</p>
              <p className="text-xs text-slate-300 mt-1">Direct Bank Subsidy</p>
            </div>
            <div className="bg-slate-800/80 border border-slate-700/80 rounded-xl p-4">
              <p className="text-2xl font-bold text-amber-400">10-18 Days</p>
              <p className="text-xs text-slate-300 mt-1">Net Meter Clearance</p>
            </div>
            <div className="bg-slate-800/80 border border-slate-700/80 rounded-xl p-4">
              <p className="text-2xl font-bold text-amber-400">25 Years</p>
              <p className="text-xs text-slate-300 mt-1">Linear Performance Warranty</p>
            </div>
          </div>
        </div>
      </section>

      {/* Cities Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Select Your City for Local Solar Guidelines
          </h2>
          <p className="text-slate-600 mt-2 max-w-2xl mx-auto text-sm sm:text-base">
            Every region features unique electricity board net-metering guidelines, grid tariffs, and local housing society bylaws.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {locationsList.map((loc) => (
            <div
              key={loc.slug}
              className="bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden group"
            >
              <div className="p-6 sm:p-7 flex-1 flex flex-col">
                <div className="flex items-center justify-between mb-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-md bg-amber-50 text-amber-800 border border-amber-200">
                    <MapPin className="w-3.5 h-3.5 text-amber-600" />
                    {loc.state}
                  </span>
                  <span className="text-xs text-slate-500 font-medium">
                    {loc.region}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-slate-900 group-hover:text-amber-600 transition-colors">
                  {loc.name}
                </h3>
                <p className="text-xs text-slate-500 mt-1 line-clamp-1">{loc.tagline}</p>

                <p className="text-sm text-slate-600 mt-4 line-clamp-2">
                  {loc.heroSubheadline}
                </p>

                <div className="mt-6 pt-5 border-t border-slate-100 space-y-2.5 text-xs text-slate-600">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 flex items-center gap-1.5">
                      <Zap className="w-3.5 h-3.5 text-amber-500" /> DISCOM
                    </span>
                    <span className="font-semibold text-slate-800">{loc.discomShort}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-emerald-500" /> Net Metering
                    </span>
                    <span className="font-semibold text-slate-800">{loc.netMeteringDays}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 flex items-center gap-1.5">
                      <Sun className="w-3.5 h-3.5 text-amber-500" /> Sunshine
                    </span>
                    <span className="font-semibold text-slate-800">310+ Days/Year</span>
                  </div>
                </div>

                <div className="mt-5">
                  <p className="text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                    Popular Areas:
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {loc.popularNeighborhoods.slice(0, 3).map((area, idx) => (
                      <span
                        key={idx}
                        className="text-[11px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded-sm"
                      >
                        {area}
                      </span>
                    ))}
                    {loc.popularNeighborhoods.length > 3 && (
                      <span className="text-[11px] bg-slate-100 text-slate-500 px-2 py-0.5 rounded-sm">
                        +{loc.popularNeighborhoods.length - 3} more
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-slate-100">
                  <Link
                    href={`/locations/${loc.slug}`}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-amber-500 hover:text-slate-950 transition-colors shadow-sm"
                  >
                    <span>View {loc.name} Solar Guide</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Local EPC Matters */}
      <section className="bg-white border-y border-slate-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Why Choosing a Local Western UP & NCR Solar EPC Makes All The Difference
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base">
              National aggregators outsource work to third-party sub-contractors. Adina Solar maintains company-owned field engineering teams and local physical spare warehouses across the region.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-600 mb-4">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Direct DISCOM Liaison</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                We have day-to-day coordination with PVVNL division offices (Kavi Nagar, Sahibabad, Noida Sector 62, Meerut Urja Bhawan) ensuring your net meter is commissioned in days, not months.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-600 mb-4">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">2-Hour Service Response</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                With mobile technical vans stationed in Ghaziabad and Noida, any inverter fault or grid trip receives hands-on technician resolution within hours.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-600 mb-4">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">100% Subsidy Guarantee</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                We guide you through the PM Surya Ghar national portal registration, geotagging inspection, and bank account linking so your ₹78,000 subsidy arrives without delay.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-linear-to-r from-amber-500 to-amber-600 rounded-3xl p-8 sm:p-12 text-slate-950 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-xl">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider bg-slate-950/10 px-3 py-1 rounded-full">
              Free On-Site Rooftop Audit
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold mt-3">
              Ready to Slash Your Power Bill in Your City?
            </h2>
            <p className="text-slate-900/90 text-sm sm:text-base mt-2 max-w-xl">
              Get an engineer to evaluate your roof shadow profile, electrical load, and calculate your exact PM Surya Ghar subsidy payout.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0 w-full lg:w-auto">
            <Link
              href="/get-quote"
              className="w-full sm:w-auto text-center px-6 py-3.5 rounded-xl bg-slate-950 text-white font-bold hover:bg-slate-800 transition-colors shadow-md"
            >
              Book Free Site Survey
            </Link>
            <a
              href="tel:+919826012345"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white text-slate-950 font-bold hover:bg-slate-100 transition-colors shadow-md"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Call Solar Engineer</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
