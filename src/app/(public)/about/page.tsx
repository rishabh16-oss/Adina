import { constructMetadata } from "@/lib/seo";
import Link from "next/link";
import {
  ShieldCheck,
  Award,
  Users,
  Target,
  Sun,
  MapPin,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { SafeImage } from "@/components/ui/SafeImage";

export const metadata = constructMetadata({
  title: "About Us | Ghaziabad & NCR Solar Engineering Leaders",
  description:
    "Learn about Adina Solar Solutions, our mission, technical certifications, MNRE channel empanelment, and solar engineering team based in Ghaziabad, UP.",
  path: "/about",
});

export default function AboutPage() {
  const stats = [
    { label: "Solar Capacity Installed", value: "12.5+ MW" },
    { label: "Commissioned Rooftops", value: "500+" },
    { label: "Combined Engineering Exp.", value: "35+ Years" },
    { label: "Ghaziabad & NCR Districts Served", value: "12+" },
  ];

  const values = [
    {
      title: "Zero Compromise on Quality",
      desc: "We solely partner with Tier-1 BloombergNEF listed module manufacturers and European/leading string inverters for bulletproof longevity.",
      icon: ShieldCheck,
    },
    {
      title: "Full Transparency & Zero Hidden Costs",
      desc: "Every quotation provides a line-item breakdown of module wattage, structure thickness, cabling gauge, and DISCOM application fees.",
      icon: CheckCircle2,
    },
    {
      title: "Swift Subsidy Disbursement",
      desc: "Our dedicated liaison desk tracks every step of your PM Surya Ghar application to ensure prompt direct bank transfers.",
      icon: Award,
    },
    {
      title: "Customer-First O&M",
      desc: "Solar is a 25-year relationship. Our in-house technical team provides proactive periodic servicing and fast emergency callouts.",
      icon: Users,
    },
  ];

  return (
    <div className="py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-900 border border-amber-200">
            About Adina Solar Solutions
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Accelerating Western UP &amp; NCR&apos;s Transition to Clean, Sustainable Solar Power
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Headquartered at Plot 42, RDC Raj Nagar, Ghaziabad, Adina Solar Solutions is an
            engineering-first solar EPC company founded with a simple mission: to make
            clean solar electricity accessible, transparent, and profitable for every home,
            enterprise, and farm across Uttar Pradesh and Delhi NCR.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 bg-slate-900 rounded-3xl p-8 sm:p-12 text-white text-center shadow-xl">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="text-3xl sm:text-4xl font-black text-amber-400">
                {s.value}
              </div>
              <div className="text-xs sm:text-sm text-slate-300 mt-1 font-medium">
                {s.label}
              </div>
            </div>
          ))}
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-600">
              Our Journey
            </span>
            <h2 className="text-3xl font-black text-slate-900">
              From Local Rooftops to Multi-Megawatt Industrial Power Plants
            </h2>
            <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
              <p>
                Adina Solar was founded by seasoned electrical engineers and renewable
                energy specialists with decades of collective experience in power
                generation and grid infrastructure.
              </p>
              <p>
                Seeing that the market was flooded with sub-par panels, cut corners in
                galvanization, and confusing subsidy paperwork, we built Adina Solar to
                be the gold standard of trust and technical craftsmanship in Uttar Pradesh.
              </p>
              <p>
                Today, we take immense pride in having installed over 12.5 MW of solar
                capacity across Ghaziabad, Noida, Greater Noida, Sahibabad, Meerut, and Hapur,
                saving our clients millions of rupees every month while offsetting
                thousands of tons of carbon emissions annually.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3] bg-slate-900">
              <SafeImage
                src="/images/commercial-rooftop-plant.jpg"
                alt="Adina Solar engineers inspecting rooftop installation in Sahibabad Ghaziabad"
                className="w-full h-full object-cover"
                wrapperClassName="w-full h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-6 text-white">
                <div>
                  <div className="text-amber-400 text-xs font-bold uppercase">
                    Safety &amp; Engineering
                  </div>
                  <div className="text-base font-bold">
                    MNRE Certified Standards · 150 km/h Wind Resistance Design
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div className="space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="text-3xl font-black text-slate-900">
              Our Engineering Principles
            </h2>
            <p className="text-sm text-slate-600">
              The foundational values that guide every design drawing, bolt tightening,
              and client interaction.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => {
              const Icon = v.icon;
              return (
                <div
                  key={v.title}
                  className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-sm hover:shadow-lg transition-all space-y-3"
                >
                  <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-base">{v.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{v.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Location & Contact Ribbon */}
        <div className="bg-amber-50 rounded-3xl p-8 border border-amber-200 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-amber-500 text-white rounded-2xl flex items-center justify-center shrink-0">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900">
                Visit our Ghaziabad Engineering Office
              </h4>
              <p className="text-xs text-slate-600">
                Plot 42, RDC Raj Nagar, Ghaziabad, Uttar Pradesh 201002
              </p>
            </div>
          </div>

          <Link
            href="/contact"
            className="solar-gradient text-white font-bold py-3 px-6 rounded-xl text-sm shadow-md hover:brightness-105 active:scale-95 transition-all shrink-0 flex items-center gap-2"
          >
            <span>Contact Our Team</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
