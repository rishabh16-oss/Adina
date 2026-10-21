"use client";

import { useState } from "react";
import { calculateSolarEstimate } from "@/lib/calculator";
import { formatCurrency } from "@/lib/utils";
import { submitCalculatorLead } from "@/actions/lead.actions";
import {
  Sun,
  Zap,
  ShieldCheck,
  TrendingUp,
  Leaf,
  Layers,
  ArrowRight,
  CheckCircle2,
  Calendar,
  Sparkles,
} from "lucide-react";

export function SolarCalculator({ initialBill = 4500, initialRoof = 500 }: { initialBill?: number; initialRoof?: number }) {
  const [monthlyBill, setMonthlyBill] = useState<number>(initialBill);
  const [roofArea, setRoofArea] = useState<number>(initialRoof);

  // Form submission modal state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("Ghaziabad");

  const result = calculateSolarEstimate(monthlyBill, roofArea);

  async function handleLeadSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg("");

    const res = await submitCalculatorLead({
      name,
      phone,
      city,
      monthlyBill,
      roofArea,
      recommendedKw: result.recommendedKw,
    });

    setIsSubmitting(false);
    if (res.success) {
      setSubmitted(true);
    } else {
      setErrorMsg(res.error || "Submission failed. Please call us directly.");
    }
  }

  return (
    <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
      <div className="p-6 sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls Column */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200 mb-3">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>Uttar Pradesh Tariff & PM Surya Ghar Rules</span>
              </div>
              <h3 className="text-2xl font-bold text-slate-900">
                Solar ROI & Savings Calculator
              </h3>
              <p className="text-sm text-slate-500 mt-1">
                Move the sliders to calculate your recommended solar plant size,
                direct subsidy, and payback period.
              </p>
            </div>

            {/* Slider 1: Monthly Bill */}
            <div className="space-y-3 bg-slate-50/70 p-5 rounded-2xl border border-slate-100">
              <div className="flex justify-between items-center">
                <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                  <Zap className="w-4 h-4 text-amber-500" />
                  Monthly Electricity Bill
                </label>
                <span className="text-lg font-bold text-amber-600 bg-amber-50 px-3 py-1 rounded-lg border border-amber-200">
                  {formatCurrency(monthlyBill)}
                </span>
              </div>
              <input
                type="range"
                min={800}
                max={30000}
                step={200}
                value={monthlyBill}
                onChange={(e) => setMonthlyBill(Number(e.target.value))}
                className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-500"
              />
              <div className="flex justify-between text-xs text-slate-400">
                <span>₹800/mo</span>
                <span>₹15,000/mo</span>
                <span>₹30,000+/mo</span>
              </div>
            </div>

            {/* Slider 2: Roof Area */}
            <div className="space-y-3 bg-slate-50/70 p-5 rounded-2xl border border-slate-100">
              <div className="flex justify-between items-center">
                <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-emerald-600" />
                  Usable Shadow-Free Roof Area
                </label>
                <span className="text-lg font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-lg border border-emerald-200">
                  {roofArea} sq. ft.
                </span>
              </div>
              <input
                type="range"
                min={150}
                max={2500}
                step={50}
                value={roofArea}
                onChange={(e) => setRoofArea(Number(e.target.value))}
                className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
              <div className="flex justify-between text-xs text-slate-400">
                <span>150 sq.ft</span>
                <span>1,200 sq.ft</span>
                <span>2,500+ sq.ft</span>
              </div>
            </div>

            {/* Direct Bank Subsidy Highlight */}
            <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200/80 rounded-2xl p-4 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-md">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                  PM Surya Ghar DBT Subsidy
                </div>
                <div className="text-xl font-extrabold text-emerald-950">
                  {formatCurrency(result.suryaGharSubsidy)} Direct Credit
                </div>
                <p className="text-xs text-emerald-800/80 mt-0.5">
                  Directly deposited into your Aadhaar-linked bank account
                </p>
              </div>
            </div>
          </div>

          {/* Results Column */}
          <div className="lg:col-span-7 bg-slate-900 rounded-2xl p-6 sm:p-8 text-white space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
              <div>
                <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">
                  Recommended System Capacity
                </p>
                <div className="text-4xl font-black text-amber-400 flex items-baseline gap-2">
                  <span>{result.recommendedKw} kW</span>
                  <span className="text-sm font-medium text-slate-300">
                    On-Grid Rooftop
                  </span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">
                  Estimated Generation
                </p>
                <div className="text-2xl font-bold text-white">
                  ~{result.monthlyGenerationKwh}{" "}
                  <span className="text-sm text-slate-400">units/mo</span>
                </div>
                <p className="text-xs text-slate-400">
                  ({result.annualGenerationKwh.toLocaleString("en-IN")} units/yr)
                </p>
              </div>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700/60">
                <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                  <Sun className="w-4 h-4 text-amber-400" />
                  <span>Modules</span>
                </div>
                <div className="text-lg font-bold text-white">
                  {result.solarPanelsCount}{" "}
                  <span className="text-xs font-normal text-slate-400">
                    Panels (545W)
                  </span>
                </div>
              </div>

              <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700/60">
                <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                  <TrendingUp className="w-4 h-4 text-emerald-400" />
                  <span>Annual Savings</span>
                </div>
                <div className="text-lg font-bold text-emerald-400">
                  {formatCurrency(result.estimatedAnnualSavings)}
                </div>
              </div>

              <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700/60">
                <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                  <Calendar className="w-4 h-4 text-sky-400" />
                  <span>Payback Period</span>
                </div>
                <div className="text-lg font-bold text-sky-400">
                  ~{result.paybackPeriodYears} Years
                </div>
              </div>

              <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700/60">
                <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                  <Leaf className="w-4 h-4 text-green-400" />
                  <span>CO₂ Offset</span>
                </div>
                <div className="text-lg font-bold text-green-400">
                  {result.co2OffsetTonsPerYear} Tons/yr
                </div>
              </div>

              <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700/60">
                <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                  <ShieldCheck className="w-4 h-4 text-amber-400" />
                  <span>Performance</span>
                </div>
                <div className="text-lg font-bold text-white">25-Year Warranty</div>
              </div>

              <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700/60">
                <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                  <Zap className="w-4 h-4 text-amber-400" />
                  <span>25-Yr Lifetime Savings</span>
                </div>
                <div className="text-lg font-bold text-amber-300">
                  {formatCurrency(result.estimatedAnnualSavings * 25)}
                </div>
              </div>
            </div>

            {/* Financial Summary */}
            <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <div className="text-xs text-slate-400">
                  Estimated Net Investment After Subsidy:
                </div>
                <div className="text-2xl font-black text-white flex items-baseline gap-2">
                  <span>{formatCurrency(result.netEstimatedCost)}</span>
                  <span className="text-xs text-slate-400 line-through">
                    {formatCurrency(result.estimatedGrossCost)}
                  </span>
                </div>
              </div>

              <div className="text-xs text-slate-400 sm:text-right max-w-xs">
                Includes Tier-1 bifacial modules, inverter, structure, PVVNL / UPPCL net meter liaison & 5-year maintenance.
              </div>
            </div>

            {/* Lead Capture Form Inside Calculator */}
            {!submitted ? (
              <form
                onSubmit={handleLeadSubmit}
                className="pt-4 border-t border-slate-800 space-y-3"
              >
                <div className="text-sm font-semibold text-white flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-400" />
                  <span>Get Official DISCOM Feasibility Report for this {result.recommendedKw} kW System</span>
                </div>

                {errorMsg && (
                  <div className="p-3 bg-red-900/60 border border-red-700 text-red-200 text-xs rounded-lg">
                    {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    required
                    placeholder="Your Full Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="10-digit Mobile No."
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                  <input
                    type="text"
                    placeholder="City / Area in MP"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full solar-gradient text-white font-bold py-3 px-6 rounded-xl shadow-lg hover:brightness-110 active:scale-[0.99] transition-all flex items-center justify-center gap-2 text-sm disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span>Submitting Feasibility Request...</span>
                  ) : (
                    <>
                      <span>Lock In My ₹{result.suryaGharSubsidy.toLocaleString("en-IN")} Subsidy & Get Free Site Visit</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            ) : (
              <div className="p-5 bg-emerald-950/80 border border-emerald-500/50 rounded-2xl text-center space-y-2 animate-in fade-in">
                <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                <h4 className="text-lg font-bold text-white">
                  Feasibility Request Received!
                </h4>
                <p className="text-xs text-emerald-200/90 max-w-md mx-auto">
                  Thank you, <strong>{name}</strong>! An Adina Solar technical
                  engineer will call you on <strong>{phone}</strong> within 2 hours
                  with your DISCOM net-metering report and subsidy application steps.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
