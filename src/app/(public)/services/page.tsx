import { getServices } from "@/services/content.service";
import { constructMetadata } from "@/lib/seo";
import Link from "next/link";
import {
  Sun,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Zap,
  Building2,
  Droplets,
  Flame,
  Wrench,
} from "lucide-react";

export const metadata = constructMetadata({
  title: "Solar Installation Services in Ghaziabad | Rooftop, Industrial & Pumps",
  description:
    "Explore Adina Solar's full range of clean energy services: residential rooftop solar, commercial & industrial solar plants, solar water pumps (PM KUSUM), solar water heaters, and AMC.",
  path: "/services",
});

const iconMap: Record<string, any> = {
  Sun,
  Building2,
  Droplets,
  Flame,
  Wrench,
};

export default async function ServicesPage() {
  const services = await getServices();

  return (
    <div className="py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-900 border border-amber-200">
            End-To-End Clean Energy EPC
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Solar Energy Solutions Tailored For Central India
          </h1>
          <p className="text-base sm:text-lg text-slate-600">
            Whether you want to eliminate residential electric bills, reduce factory
            operating overheads, or power irrigation pumps without grid outages, we
            engineer high-yield solar systems with 25-year performance warranties.
          </p>
        </div>

        <div className="space-y-10">
          {services.map((service, index) => {
            const Icon = iconMap[service.iconOrImage || "Sun"] || Sun;
            const isReversed = index % 2 === 1;

            return (
              <div
                key={service.slug}
                className={`bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/90 shadow-sm hover:shadow-xl transition-all grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${
                  isReversed ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className={`space-y-4 ${isReversed ? "lg:col-span-7 lg:order-2" : "lg:col-span-7"}`}>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-600 flex items-center justify-center">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-wider text-amber-600 bg-amber-50 px-2.5 py-1 rounded-lg">
                      Turnkey Solution #{index + 1}
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                    {service.title}
                  </h2>

                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                    {service.summary}
                  </p>

                  <div className="pt-2 flex flex-wrap gap-4">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-2 solar-gradient text-white text-sm font-bold px-5 py-2.5 rounded-xl shadow-md hover:brightness-105 active:scale-95 transition-all"
                    >
                      <span>Explore Specifications & Benefits</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>

                    <Link
                      href="/get-quote"
                      className="inline-flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors"
                    >
                      <span>Request Free Quote</span>
                    </Link>
                  </div>
                </div>

                <div className={`${isReversed ? "lg:col-span-5 lg:order-1" : "lg:col-span-5"}`}>
                  <div className="bg-slate-900 rounded-2xl p-6 text-white space-y-4 shadow-lg border border-slate-800">
                    <h3 className="text-base font-bold text-amber-400 flex items-center gap-2">
                      <ShieldCheck className="w-5 h-5 text-amber-400" />
                      Key Specifications
                    </h3>
                    <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>Tier-1 N-Type TOPCon / Bifacial Mono-PERC modules</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>PVVNL & UPPCL Net-metering approval liaison</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>Hot-dip galvanized structure with 150 km/h wind rating</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>Real-time Wi-Fi/4G telemetry generation monitoring app</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
