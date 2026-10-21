"use client";

import { useState } from "react";
import { submitQuoteForm } from "@/actions/lead.actions";
import {
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Building,
  Home,
  Factory,
  Tractor,
  Zap,
} from "lucide-react";

export function QuoteForm() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    city: "Ghaziabad",
    customerType: "RESIDENTIAL" as const,
    monthlyBill: 4500,
    roofArea: 500,
    message: "",
  });

  const propertyTypes = [
    { id: "RESIDENTIAL", label: "Residential", desc: "Homes, Villas, Row Houses", icon: Home },
    { id: "COMMERCIAL", label: "Commercial", desc: "Offices, Schools, Hospitals", icon: Building },
    { id: "INDUSTRIAL", label: "Industrial", desc: "Factories, Warehouses, Plants", icon: Factory },
    { id: "AGRICULTURAL", label: "Agricultural", desc: "Farms, Irrigation Solar Pumps", icon: Tractor },
  ];

  async function handleFinalSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await submitQuoteForm(formData);
    setLoading(false);

    if (res.success) {
      setSuccess(true);
    } else {
      setError(res.error || "Failed to submit quote. Please check your inputs.");
    }
  }

  if (success) {
    return (
      <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-2xl border border-emerald-100 text-center space-y-4 max-w-xl mx-auto">
        <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto shadow-inner">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <h3 className="text-2xl font-bold text-slate-900">
          Quote Request Received!
        </h3>
        <p className="text-sm text-slate-600 leading-relaxed">
          Thank you, <strong>{formData.name}</strong>. Our senior solar design
          engineer will review your electrical requirements for{" "}
          <strong>{formData.city}</strong> and call you at{" "}
          <strong>{formData.phone}</strong> with a detailed cost-benefit report and
          subsidy calculation.
        </p>
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-xs text-amber-900 text-left space-y-1">
          <p className="font-semibold flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-amber-600" />
            What happens next?
          </p>
          <ul className="list-disc list-inside text-amber-800 space-y-0.5">
            <li>Free 3D shadow analysis of your roof coordinates.</li>
            <li>Detailed quotation with Tier-1 bifacial modules & inverters.</li>
            <li>Assistance with PVVNL / UPPCL net meter application.</li>
          </ul>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl shadow-2xl border border-slate-100 p-6 sm:p-10 max-w-2xl mx-auto">
      {/* Progress Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-5 mb-6">
        <div>
          <span className="text-xs font-bold text-amber-600 uppercase tracking-wider">
            Step {step} of 3
          </span>
          <h2 className="text-xl font-bold text-slate-900">
            {step === 1 && "Select Property Type"}
            {step === 2 && "Electricity Bill & Roof Size"}
            {step === 3 && "Contact Details & Site Location"}
          </h2>
        </div>
        <div className="flex gap-1.5">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`w-8 h-2 rounded-full transition-colors ${
                s <= step ? "bg-amber-500" : "bg-slate-200"
              }`}
            />
          ))}
        </div>
      </div>

      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl">
          {error}
        </div>
      )}

      {/* Step 1: Customer Type */}
      {step === 1 && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {propertyTypes.map((t) => {
              const Icon = t.icon;
              const isSelected = formData.customerType === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() =>
                    setFormData({ ...formData, customerType: t.id as any })
                  }
                  className={`p-4 rounded-2xl border text-left flex items-start gap-3.5 transition-all ${
                    isSelected
                      ? "border-amber-500 bg-amber-50/60 ring-2 ring-amber-500/20"
                      : "border-slate-200 hover:border-slate-300 bg-white"
                  }`}
                >
                  <div
                    className={`p-2.5 rounded-xl ${
                      isSelected
                        ? "bg-amber-500 text-white"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-sm text-slate-900">
                      {t.label}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">{t.desc}</div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="pt-4 flex justify-end">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="solar-gradient text-white font-bold py-3 px-6 rounded-xl flex items-center gap-2 text-sm shadow-md hover:brightness-105 active:scale-95 transition-all"
            >
              <span>Next: Power Consumption</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Step 2: Consumption & Area */}
      {step === 2 && (
        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700 flex items-center justify-between">
              <span>Average Monthly Electricity Bill (₹)</span>
              <span className="text-base font-bold text-amber-600">
                ₹{Number(formData.monthlyBill).toLocaleString("en-IN")}
              </span>
            </label>
            <input
              type="range"
              min={800}
              max={50000}
              step={500}
              value={formData.monthlyBill}
              onChange={(e) =>
                setFormData({ ...formData, monthlyBill: Number(e.target.value) })
              }
              className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-500"
            />
            <div className="flex justify-between text-xs text-slate-400">
              <span>₹800</span>
              <span>₹25,000</span>
              <span>₹50,000+</span>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700 flex items-center justify-between">
              <span>Approximate Roof / Ground Area (Sq. Ft.)</span>
              <span className="text-base font-bold text-emerald-600">
                {formData.roofArea} sq. ft.
              </span>
            </label>
            <input
              type="range"
              min={150}
              max={3000}
              step={50}
              value={formData.roofArea}
              onChange={(e) =>
                setFormData({ ...formData, roofArea: Number(e.target.value) })
              }
              className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-500"
            />
            <div className="flex justify-between text-xs text-slate-400">
              <span>150 sq.ft</span>
              <span>1,500 sq.ft</span>
              <span>3,000+ sq.ft</span>
            </div>
          </div>

          <div className="pt-4 flex justify-between items-center">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="text-slate-600 font-medium text-sm hover:underline"
            >
              ← Back
            </button>
            <button
              type="button"
              onClick={() => setStep(3)}
              className="solar-gradient text-white font-bold py-3 px-6 rounded-xl flex items-center gap-2 text-sm shadow-md hover:brightness-105 active:scale-95 transition-all"
            >
              <span>Next: Contact Details</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Contact Details */}
      {step === 3 && (
        <form onSubmit={handleFinalSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Your Full Name *
              </label>
              <input
                type="text"
                required
                placeholder="Ramesh Patel"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Mobile Number *
              </label>
              <input
                type="tel"
                required
                placeholder="98260 12345"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                City / Location in Ghaziabad & NCR *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Indirapuram, Raj Nagar, Ghaziabad"
                value={formData.city}
                onChange={(e) =>
                  setFormData({ ...formData, city: e.target.value })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Email Address (Optional)
              </label>
              <input
                type="email"
                placeholder="ramesh@example.com"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Any specific requirement or note?
            </label>
            <textarea
              rows={2}
              placeholder="e.g. Need elevated pergola structure, or want hybrid inverter with battery backup..."
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500 resize-none"
            ></textarea>
          </div>

          <div className="pt-2 flex justify-between items-center">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="text-slate-600 font-medium text-sm hover:underline"
            >
              ← Back
            </button>
            <button
              type="submit"
              disabled={loading}
              className="solar-gradient text-white font-bold py-3.5 px-8 rounded-xl flex items-center gap-2 text-sm shadow-lg hover:brightness-105 active:scale-95 transition-all disabled:opacity-50"
            >
              {loading ? (
                <span>Generating Quote...</span>
              ) : (
                <>
                  <Zap className="w-4 h-4 fill-current" />
                  <span>Submit & Claim PM Subsidy Quote</span>
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
