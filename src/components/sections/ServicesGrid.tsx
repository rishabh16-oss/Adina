import Link from "next/link";
import {
  Sun,
  Building2,
  Droplets,
  Flame,
  Wrench,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

interface ServiceItem {
  slug: string;
  title: string;
  summary: string;
  icon: any;
  tag: string;
  badgeColor: string;
  specs: string[];
}

const servicesData: ServiceItem[] = [
  {
    slug: "residential-rooftop-solar",
    title: "Residential Rooftop Solar",
    summary:
      "Cut household electricity bills by up to 90% with tier-1 bifacial panels eligible for up to ₹78,000 PM Surya Ghar direct bank subsidies.",
    icon: Sun,
    tag: "PM Subsidy Eligible",
    badgeColor: "bg-amber-100 text-amber-800 border-amber-200",
    specs: ["1 kW to 10 kW Systems", "₹78,000 Subsidy", "Net Metering Handled"],
  },
  {
    slug: "commercial-industrial-solar",
    title: "Commercial & Industrial Solar",
    summary:
      "Turnkey CAPEX and OPEX solar plants for factories, hospitals, and schools. Claim 40% accelerated depreciation with ROI under 3.5 years.",
    icon: Building2,
    tag: "High ROI / CAPEX-OPEX",
    badgeColor: "bg-blue-100 text-blue-800 border-blue-200",
    specs: ["20 kW to 1 MW+ Scale", "40% Tax Depreciation", "Shed & Ground Mounting"],
  },
  {
    slug: "solar-agricultural-pumps",
    title: "Solar Water Pumps (PM KUSUM)",
    summary:
      "Reliable AC/DC solar pumps for continuous farm irrigation without fuel or blackout interruptions. Available under government PM KUSUM scheme.",
    icon: Droplets,
    tag: "PM KUSUM Partner",
    badgeColor: "bg-emerald-100 text-emerald-800 border-emerald-200",
    specs: ["3 HP, 5 HP, 7.5 HP & 10 HP", "Dual Irrigation & Export", "Zero Diesel Cost"],
  },
  {
    slug: "solar-water-heaters",
    title: "Solar Thermal Water Heating",
    summary:
      "Zero-power hot water systems using evacuated tube collectors (ETC) and flat plate collectors (FPC) with insulated polyurethane storage.",
    icon: Flame,
    tag: "Instant Heating",
    badgeColor: "bg-orange-100 text-orange-800 border-orange-200",
    specs: ["100 to 5,000 LPD Capacity", "High Heat Retention", "Stainless Steel Tank"],
  },
  {
    slug: "solar-maintenance-amc",
    title: "Solar AMC & Plant Maintenance",
    summary:
      "Scheduled solar panel washing, string inverter health checks, thermal drone imaging, and telemetry monitoring to maximize lifetime plant output.",
    icon: Wrench,
    tag: "Peak Generation",
    badgeColor: "bg-slate-100 text-slate-800 border-slate-200",
    specs: ["Thermal Drone Audits", "Chemical-Free Cleaning", "Inverter Diagnostics"],
  },
];

export function ServicesGrid() {
  return (
    <section className="py-20 bg-slate-50 border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-900 border border-amber-200">
            Engineered For Ghaziabad & Delhi NCR
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Comprehensive Clean Energy Solutions
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            From single-home residential rooftops in Indirapuram and Raj Nagar to multi-megawatt
            industrial complexes in Sahibabad, we deliver turnkey reliability.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.slug}
                className="bg-white rounded-3xl p-7 shadow-sm hover:shadow-xl border border-slate-200/90 transition-all hover:-translate-y-1 flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-13 h-13 rounded-2xl bg-amber-500/10 text-amber-600 flex items-center justify-center p-3 group-hover:bg-amber-500 group-hover:text-white transition-colors shadow-xs">
                      <Icon className="w-7 h-7" />
                    </div>
                    <span
                      className={`text-[11px] font-bold px-2.5 py-1 rounded-full border ${service.badgeColor}`}
                    >
                      {service.tag}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-amber-600 transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {service.summary}
                  </p>

                  <div className="space-y-2 pt-2 border-t border-slate-100">
                    {service.specs.map((spec) => (
                      <div
                        key={spec}
                        className="flex items-center gap-2 text-xs text-slate-700"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-amber-600 hover:text-amber-700 transition-colors"
                  >
                    <span>View Specifications</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>

                  <Link
                    href="/get-quote"
                    className="text-xs font-semibold text-slate-500 hover:text-slate-900"
                  >
                    Get Quote →
                  </Link>
                </div>
              </div>
            );
          })}

          {/* Quick Consultation CTA Card */}
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-7 text-white flex flex-col justify-between shadow-xl">
            <div className="space-y-4">
              <span className="text-[11px] font-bold uppercase tracking-wider bg-amber-400/20 text-amber-300 px-3 py-1 rounded-full border border-amber-400/30">
                Custom Engineering
              </span>
              <h3 className="text-2xl font-bold">Need a Customized Solar Setup?</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Whether you need elevated terrace pergolas, battery hybrid storage,
                or industrial micro-grids, our engineering team provides complimentary
                cad designs and feasibility reports.
              </p>
            </div>

            <div className="pt-6 space-y-3">
              <Link
                href="/get-quote"
                className="w-full solar-gradient text-white font-bold py-3 px-5 rounded-xl flex items-center justify-center gap-2 text-sm shadow-md hover:brightness-105 active:scale-95 transition-all"
              >
                <span>Request Custom Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <div className="text-center text-xs text-slate-400">
                Direct Line: +91 98260 12345
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
