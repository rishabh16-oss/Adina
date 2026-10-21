import Link from "next/link";
import {
  Sun,
  ShieldCheck,
  Zap,
  ArrowRight,
  CheckCircle2,
  TrendingDown,
  Building2,
  Award,
} from "lucide-react";
import { SafeImage } from "@/components/ui/SafeImage";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-amber-500/10 via-slate-50 to-white pt-12 pb-20 lg:pt-20 lg:pb-28">
      {/* Decorative solar glow backgrounds */}
      <div className="absolute top-0 right-1/4 -z-10 w-96 h-96 bg-amber-400/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 -z-10 w-80 h-80 bg-emerald-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-800 text-xs sm:text-sm font-semibold">
              <Sun className="w-4 h-4 text-amber-600 animate-spin-slow" />
              <span>Ghaziabad & Delhi NCR&apos;s #1 Solar Engineering & EPC Contractor</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.15]">
              Power Your Future With{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 via-amber-500 to-orange-500">
                Zero Electricity Bills
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Cut electricity bills by up to <strong>90%</strong> with tier-1 on-grid
              rooftop solar installations. Claim direct bank subsidies up to{" "}
              <strong className="text-emerald-700">₹78,000</strong> under PM Surya
              Ghar Muft Bijli Yojana with end-to-end PVVNL / UPPCL net-metering approvals.
            </p>

            {/* Value Highlights */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 text-left max-w-xl mx-auto lg:mx-0">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-800 bg-white p-2.5 rounded-xl border border-slate-200/80 shadow-xs">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>₹78k PM Subsidy</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-800 bg-white p-2.5 rounded-xl border border-slate-200/80 shadow-xs">
                <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0" />
                <span>25-Yr Warranty</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-800 bg-white p-2.5 rounded-xl border border-slate-200/80 shadow-xs">
                <Zap className="w-4 h-4 text-sky-600 shrink-0" />
                <span>DISCOM Liaison</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <Link
                href="/solar-calculator"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 solar-gradient text-white font-bold px-7 py-3.5 rounded-xl text-base shadow-lg shadow-amber-500/25 hover:shadow-xl hover:brightness-105 active:scale-95 transition-all"
              >
                <span>Calculate Your Savings</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/get-quote"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white text-slate-800 border-2 border-slate-200 hover:border-amber-400 font-bold px-7 py-3.5 rounded-xl text-base shadow-sm hover:bg-amber-50/50 active:scale-95 transition-all"
              >
                <span>Request Free Site Survey</span>
              </Link>
            </div>
          </div>

          {/* Right Visual Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md bg-white rounded-3xl p-6 sm:p-7 shadow-2xl border border-slate-100">
              {/* Subsidy Badge */}
              <div className="absolute -top-4 -right-4 bg-emerald-600 text-white text-xs font-extrabold px-3.5 py-1.5 rounded-full shadow-lg flex items-center gap-1.5 border-2 border-white animate-bounce-slow">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>PM Surya Ghar Ready</span>
              </div>

              <div className="space-y-5">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden relative shadow-inner bg-slate-900">
                  <SafeImage
                    src="/images/hero-solar-pergola.jpg"
                    alt="10 kW Luxury Pergola Solar installation in Raj Nagar Extension Ghaziabad"
                    className="w-full h-full object-cover"
                    wrapperClassName="w-full h-full"
                    priority={true}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-4">
                    <div className="text-white">
                      <div className="text-xs font-semibold text-amber-400 uppercase tracking-wider">
                        Featured Commission
                      </div>
                      <div className="text-sm font-bold">
                        10 kW Luxury Pergola Solar · Raj Nagar Extension, Ghaziabad
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quick Impact Stats */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-amber-50/80 border border-amber-200/80 p-3.5 rounded-xl">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-800 mb-0.5">
                      <TrendingDown className="w-4 h-4 text-amber-600" />
                      <span>Monthly Bill Drop</span>
                    </div>
                    <div className="text-xl font-black text-amber-950">
                      ₹8,500 → ₹350
                    </div>
                  </div>

                  <div className="bg-emerald-50/80 border border-emerald-200/80 p-3.5 rounded-xl">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-800 mb-0.5">
                      <Award className="w-4 h-4 text-emerald-600" />
                      <span>Payback Achieved</span>
                    </div>
                    <div className="text-xl font-black text-emerald-950">
                      3.2 Years
                    </div>
                  </div>
                </div>

                <div className="pt-2 text-center text-xs text-slate-500 flex items-center justify-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5 text-amber-500" />
                  <span>500+ Homes and Businesses Empowered in Ghaziabad & UP</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Global Impact Counter Ribbon */}
        <div className="mt-16 pt-10 border-t border-slate-200/80 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-3xl sm:text-4xl font-black text-slate-900">
              12.5+ <span className="text-amber-500">MW</span>
            </div>
            <div className="text-xs sm:text-sm font-medium text-slate-500 mt-1">
              Total Solar Capacity Installed
            </div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-black text-slate-900">
              ₹4.8+ <span className="text-emerald-600">Cr</span>
            </div>
            <div className="text-xs sm:text-sm font-medium text-slate-500 mt-1">
              Annual Client Power Savings
            </div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-black text-slate-900">
              100%
            </div>
            <div className="text-xs sm:text-sm font-medium text-slate-500 mt-1">
              Subsidy Approval Success Rate
            </div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-black text-slate-900">
              25 <span className="text-amber-500">Years</span>
            </div>
            <div className="text-xs sm:text-sm font-medium text-slate-500 mt-1">
              Linear Performance Guarantee
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
