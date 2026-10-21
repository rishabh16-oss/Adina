import { notFound } from "next/navigation";
import Link from "next/link";
import { getAllLocations, getLocationBySlug } from "@/data/locations";
import { constructMetadata, siteConfig } from "@/lib/seo";
import { LocationJsonLd } from "@/components/seo/LocationJsonLd";
import { ContactForm } from "@/components/forms/ContactForm";
import {
  MapPin,
  Zap,
  Sun,
  ShieldCheck,
  CheckCircle2,
  Clock,
  PhoneCall,
  ArrowRight,
  TrendingUp,
  FileCheck2,
  Building,
  HelpCircle,
  Quote,
} from "lucide-react";

interface Props {
  params: Promise<{ city: string }>;
}

export async function generateStaticParams() {
  const locs = getAllLocations();
  return locs.map((loc) => ({
    city: loc.slug,
  }));
}

export async function generateMetadata({ params }: Props) {
  const { city } = await params;
  const location = getLocationBySlug(city);
  if (!location) return {};

  return constructMetadata({
    title: location.metaTitle,
    description: location.metaDescription,
    path: `/locations/${location.slug}`,
  });
}

export default async function CityLocationPage({ params }: Props) {
  const { city } = await params;
  const location = getLocationBySlug(city);

  if (!location) {
    notFound();
  }

  return (
    <>
      <LocationJsonLd location={location} />

      <div className="bg-slate-50 min-h-screen">
        {/* Breadcrumb Navigation */}
        <div className="bg-slate-900 border-b border-slate-800 text-xs py-3 px-4 sm:px-6 lg:px-8 text-slate-400">
          <div className="max-w-7xl mx-auto flex items-center gap-2">
            <Link href="/" className="hover:text-amber-400 transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/locations" className="hover:text-amber-400 transition-colors">
              Locations
            </Link>
            <span>/</span>
            <span className="text-amber-400 font-semibold">{location.name}</span>
          </div>
        </div>

        {/* Hero Section */}
        <section className="bg-linear-to-b from-slate-900 via-slate-800 to-slate-900 text-white py-16 sm:py-20 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#f59e0b_1px,transparent_1px)] [background-size:20px_20px]" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold">
                  <MapPin className="w-3.5 h-3.5" />
                  {location.name}, {location.state}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
                  <Zap className="w-3.5 h-3.5" />
                  {location.discomShort} Empanelled
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold">
                  PM Surya Ghar Subsidy ₹78,000
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
                {location.heroHeadline}
              </h1>

              <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed">
                {location.heroSubheadline}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#quote-form"
                  className="px-6 py-3.5 rounded-xl bg-amber-500 text-slate-950 font-bold hover:bg-amber-400 transition-colors shadow-lg shadow-amber-500/20"
                >
                  Book Free {location.name} Site Survey
                </a>
                <a
                  href={`tel:${location.serviceOffice.phone}`}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-800 border border-slate-700 text-white font-semibold hover:bg-slate-700 transition-colors"
                >
                  <PhoneCall className="w-4 h-4 text-amber-400" />
                  <span>{location.serviceOffice.phone}</span>
                </a>
              </div>
            </div>

            {/* Quick Metrics Cards */}
            <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-slate-800/90 border border-slate-700/80 rounded-xl p-4">
                <div className="flex items-center gap-2 text-amber-400 text-xs font-semibold">
                  <Clock className="w-4 h-4" />
                  <span>Net Metering Time</span>
                </div>
                <p className="text-lg font-bold text-white mt-2">{location.netMeteringDays}</p>
                <p className="text-[11px] text-slate-400 mt-0.5">Via {location.discomShort}</p>
              </div>

              <div className="bg-slate-800/90 border border-slate-700/80 rounded-xl p-4">
                <div className="flex items-center gap-2 text-emerald-400 text-xs font-semibold">
                  <Sun className="w-4 h-4" />
                  <span>Solar Radiation</span>
                </div>
                <p className="text-lg font-bold text-white mt-2">{location.annualSolarHours}</p>
                <p className="text-[11px] text-slate-400 mt-0.5">Optimal PV generation</p>
              </div>

              <div className="bg-slate-800/90 border border-slate-700/80 rounded-xl p-4">
                <div className="flex items-center gap-2 text-blue-400 text-xs font-semibold">
                  <Zap className="w-4 h-4" />
                  <span>Grid Power Tariff</span>
                </div>
                <p className="text-lg font-bold text-white mt-2">{location.tariffResidential}</p>
                <p className="text-[11px] text-slate-400 mt-0.5">Commercial: {location.tariffCommercial}</p>
              </div>

              <div className="bg-slate-800/90 border border-slate-700/80 rounded-xl p-4">
                <div className="flex items-center gap-2 text-amber-400 text-xs font-semibold">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Warranty Support</span>
                </div>
                <p className="text-lg font-bold text-white mt-2">25 Years</p>
                <p className="text-[11px] text-slate-400 mt-0.5">Tier-1 Linear Performance</p>
              </div>
            </div>
          </div>
        </section>

        {/* Key Highlights */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              <CheckCircle2 className="w-6 h-6 text-amber-500" />
              Why Choose Adina Solar in {location.name}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {location.keyHighlights.map((highlight, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="w-2 h-2 rounded-full bg-amber-500 mt-2 shrink-0" />
                  <p className="text-sm text-slate-700 leading-relaxed font-medium">{highlight}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Financial ROI & Subsidy Table */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
            <div className="p-6 sm:p-8 border-b border-slate-100 bg-slate-50/50">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold mb-2">
                <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
                <span>Financial Analysis</span>
              </div>
              <h2 className="text-2xl font-bold text-slate-900">
                {location.name} Solar System Cost, PM Surya Ghar Subsidy & Payback
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Estimated turnkey prices including Tier-1 bifacial panels, European/Indian certified inverters, GI structure, and complete {location.discomShort} net-metering liaison.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-100/80 text-xs uppercase text-slate-600 tracking-wider">
                  <tr>
                    <th className="py-3.5 px-4 sm:px-6 font-semibold">System Size</th>
                    <th className="py-3.5 px-4 font-semibold">Est. Gross Cost</th>
                    <th className="py-3.5 px-4 font-semibold text-emerald-700">Govt Subsidy</th>
                    <th className="py-3.5 px-4 font-semibold text-slate-900">Net Investment</th>
                    <th className="py-3.5 px-4 font-semibold">Monthly Generation</th>
                    <th className="py-3.5 px-4 font-semibold text-emerald-600">Est. Monthly Savings</th>
                    <th className="py-3.5 px-4 sm:px-6 font-semibold">Payback Period</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {location.roiData.map((row, idx) => (
                    <tr key={idx} className="hover:bg-amber-50/40 transition-colors">
                      <td className="py-4 px-4 sm:px-6 font-bold text-slate-900">
                        {row.systemKw} kW
                        <span className="block text-[11px] font-normal text-slate-500">{row.category}</span>
                      </td>
                      <td className="py-4 px-4 text-slate-600">{row.avgCost}</td>
                      <td className="py-4 px-4 font-semibold text-emerald-600 bg-emerald-50/30">{row.subsidy}</td>
                      <td className="py-4 px-4 font-bold text-slate-900">{row.netCost}</td>
                      <td className="py-4 px-4 text-slate-600">~{row.monthlyUnits} Units</td>
                      <td className="py-4 px-4 font-bold text-emerald-600">{row.monthlySavings}</td>
                      <td className="py-4 px-4 sm:px-6 font-semibold text-amber-600">{row.paybackYrs}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-4 bg-slate-50 text-xs text-slate-500 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-2">
              <span>* Figures are approximate based on {location.name} standard grid solar irradiance and PVVNL/NPCL tariff slabs.</span>
              <Link href="/solar-calculator" className="text-amber-600 font-semibold hover:underline">
                Open Custom Solar Calculator &rarr;
              </Link>
            </div>
          </div>
        </section>

        {/* Step-by-Step Local Net-Metering Process */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 shadow-sm">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                Turnkey Workflow
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-2">
                5 Simple Steps to Rooftop Solar in {location.name}
              </h2>
              <p className="text-sm text-slate-600 mt-2">
                Adina Solar manages 100% of the technical design, structural installation, and {location.discomShort} regulatory liaison.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-center relative">
                <div className="w-10 h-10 rounded-full bg-slate-900 text-amber-400 font-bold flex items-center justify-center mx-auto mb-3">
                  1
                </div>
                <h3 className="font-bold text-slate-900 text-sm">Site Audit</h3>
                <p className="text-xs text-slate-600 mt-1.5">
                  Engineer visits your {location.name} premises to assess shadow-free roof area, load & structure.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-center relative">
                <div className="w-10 h-10 rounded-full bg-slate-900 text-amber-400 font-bold flex items-center justify-center mx-auto mb-3">
                  2
                </div>
                <h3 className="font-bold text-slate-900 text-sm">Portal Application</h3>
                <p className="text-xs text-slate-600 mt-1.5">
                  We submit your application on the PM Surya Ghar portal for {location.discomShort} technical feasibility.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-center relative">
                <div className="w-10 h-10 rounded-full bg-slate-900 text-amber-400 font-bold flex items-center justify-center mx-auto mb-3">
                  3
                </div>
                <h3 className="font-bold text-slate-900 text-sm">EPC Installation</h3>
                <p className="text-xs text-slate-600 mt-1.5">
                  Tier-1 solar panels, string inverter, lightning arrestor, and copper earthing mounted in 2-3 days.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-center relative">
                <div className="w-10 h-10 rounded-full bg-slate-900 text-amber-400 font-bold flex items-center justify-center mx-auto mb-3">
                  4
                </div>
                <h3 className="font-bold text-slate-900 text-sm">Bi-Directional Meter</h3>
                <p className="text-xs text-slate-600 mt-1.5">
                  {location.discomShort} inspects system, synchronizes grid, and installs your solar net meter.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-center relative">
                <div className="w-10 h-10 rounded-full bg-emerald-600 text-white font-bold flex items-center justify-center mx-auto mb-3">
                  5
                </div>
                <h3 className="font-bold text-emerald-950 text-sm">DBT Subsidy Deposit</h3>
                <p className="text-xs text-emerald-800 mt-1.5">
                  Up to ₹78,000 subsidy credited directly to your bank account via government Direct Bank Transfer.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Neighborhoods & Industrial Zones */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
              <div className="flex items-center gap-2 text-amber-600 mb-3">
                <Building className="w-5 h-5" />
                <h3 className="text-lg font-bold text-slate-900">Residential Areas Served in {location.name}</h3>
              </div>
              <p className="text-xs text-slate-500 mb-4">
                We deliver turnkey rooftop solar for villas, builder floors, kothis, and high-rise apartment common areas across:
              </p>
              <div className="flex flex-wrap gap-2">
                {location.popularNeighborhoods.map((area, idx) => (
                  <span
                    key={idx}
                    className="text-xs bg-slate-100 text-slate-800 px-3 py-1.5 rounded-lg border border-slate-200/60 font-medium"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
              <div className="flex items-center gap-2 text-amber-600 mb-3">
                <Zap className="w-5 h-5" />
                <h3 className="text-lg font-bold text-slate-900">Industrial & Commercial Clusters</h3>
              </div>
              <p className="text-xs text-slate-500 mb-4">
                High-yield solar power plants for factories, cold storages, warehouses, and institutions:
              </p>
              <div className="flex flex-wrap gap-2">
                {location.industrialZones.map((zone, idx) => (
                  <span
                    key={idx}
                    className="text-xs bg-amber-50 text-amber-900 px-3 py-1.5 rounded-lg border border-amber-200/80 font-medium"
                  >
                    {zone}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Local Testimonial */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-slate-900 rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-xl">
            <Quote className="absolute right-6 bottom-6 w-32 h-32 text-slate-800/60 -z-0" />
            <div className="relative z-10 max-w-3xl">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
                Verified {location.name} Customer
              </span>
              <p className="text-lg sm:text-2xl font-medium mt-4 text-slate-200 leading-relaxed italic">
                &ldquo;{location.localTestimonial.quote}&rdquo;
              </p>
              <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-slate-800">
                <div>
                  <p className="text-base font-bold text-white">{location.localTestimonial.name}</p>
                  <p className="text-xs text-slate-400">
                    {location.localTestimonial.locality} &bull; {location.localTestimonial.systemSize}
                  </p>
                </div>
                <div className="bg-amber-500/10 border border-amber-500/20 px-4 py-2 rounded-xl">
                  <p className="text-xs text-amber-400 font-semibold">Verified Monthly Savings</p>
                  <p className="text-base font-extrabold text-amber-300">{location.localTestimonial.monthlySavings}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Local FAQs */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 shadow-sm">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                Frequently Asked Questions
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-2">
                Rooftop Solar in {location.name}: Key FAQs
              </h2>
            </div>

            <div className="space-y-4 max-w-4xl mx-auto">
              {location.faqs.map((faq, idx) => (
                <details
                  key={idx}
                  className="group border border-slate-200 rounded-xl p-5 open:bg-slate-50/50 open:border-amber-400 transition-colors"
                >
                  <summary className="font-semibold text-slate-900 cursor-pointer flex items-center justify-between gap-4 text-sm sm:text-base list-none">
                    <span>{faq.question}</span>
                    <span className="text-amber-600 group-open:rotate-180 transition-transform font-bold text-lg">
                      &darr;
                    </span>
                  </summary>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Local Lead Capture Form & Office Details */}
        <section id="quote-form" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Office Info */}
            <div className="lg:col-span-5 bg-slate-900 rounded-3xl p-8 text-white shadow-lg">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
                Local Presence
              </span>
              <h3 className="text-2xl font-bold mt-4">
                Adina Solar {location.name} Service Desk
              </h3>
              <p className="text-slate-300 text-sm mt-2 leading-relaxed">
                Connect with our local project engineers for rooftop shadow analysis, PVVNL liaison, and subsidy paperwork.
              </p>

              <div className="mt-8 space-y-4 text-sm text-slate-300">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">Office Address</p>
                    <p className="text-xs text-slate-400 mt-0.5">{location.serviceOffice.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <PhoneCall className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">Direct Phone</p>
                    <a href={`tel:${location.serviceOffice.phone}`} className="text-xs text-amber-400 hover:underline">
                      {location.serviceOffice.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Zap className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">Coverage Area</p>
                    <p className="text-xs text-slate-400 mt-0.5">
                      All sectors & industrial zones in {location.name} and surrounding {location.region} belt.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-800 text-xs text-slate-400">
                <p className="font-semibold text-slate-300">Office Working Hours:</p>
                <p className="mt-1">Monday – Saturday: 9:00 AM – 7:30 PM (Sunday by appointment)</p>
              </div>
            </div>

            {/* Right: Contact Form */}
            <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-8 shadow-sm">
              <h3 className="text-2xl font-bold text-slate-900">
                Request On-Site Rooftop Survey in {location.name}
              </h3>
              <p className="text-sm text-slate-600 mt-1 mb-6">
                Fill in your details below. Our {location.name} engineering team will contact you within 2 hours with estimated savings.
              </p>
              <ContactForm />
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
