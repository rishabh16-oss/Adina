import { constructMetadata } from "@/lib/seo";
import { SolarCalculator } from "@/components/forms/SolarCalculator";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import {
  Sun,
  ShieldCheck,
  TrendingUp,
  FileCheck2,
  HelpCircle,
} from "lucide-react";

export const metadata = constructMetadata({
  title: "Solar Calculator Ghaziabad UP | System Size, Cost & PM Subsidy",
  description:
    "Free rooftop solar calculator for Ghaziabad and Uttar Pradesh. Calculate recommended kW capacity, PM Surya Ghar subsidy (up to ₹78,000), monthly bill savings, and ROI.",
  path: "/solar-calculator",
});

const calculatorFaqs = [
  {
    question: "How accurate is this solar savings calculation?",
    answer:
      "Our calculator uses real Ghaziabad & NCR solar irradiance averages (~4.3 peak sun hours daily) and the prevailing PVVNL / UPPCL domestic energy tariff structure (~₹7.20/unit). Actual generation will vary slightly based on roof tilt, orientation, and local shading.",
  },
  {
    question: "When is the PM Surya Ghar subsidy credited to my account?",
    answer:
      "The direct DBT subsidy is credited by the central government within approximately 30 days following the installation of your net meter and issuance of the commissioning certificate.",
  },
  {
    question: "Do I need to pay the gross amount or net amount?",
    answer:
      "Under national portal guidelines, you pay the agreed vendor contract amount, and the central government deposits the subsidy directly into your bank account via Direct Benefit Transfer (DBT). We assist you in every step.",
  },
];

export default function SolarCalculatorPage() {
  return (
    <div className="py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-900 border border-amber-200">
            <Sun className="w-3.5 h-3.5 text-amber-600" />
            <span>Ghaziabad &amp; NCR Solar Estimator</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Solar Rooftop ROI & Subsidy Calculator
          </h1>
          <p className="text-base sm:text-lg text-slate-600">
            Find out exactly how many solar panels you need, how much you will save
            on your electricity bill, and how to claim up to ₹78,000 in government subsidies.
          </p>
        </div>

        {/* The Interactive Calculator */}
        <SolarCalculator initialBill={5000} initialRoof={600} />

        {/* Step-by-Step Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-7 rounded-3xl border border-slate-200/90 shadow-sm space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Sun className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900 text-lg">
              1. System Sizing
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              We analyze your 12-month power consumption pattern so your rooftop
              solar plant covers 90% to 100% of your daytime usage without over-investing.
            </p>
          </div>

          <div className="bg-white p-7 rounded-3xl border border-slate-200/90 shadow-sm space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900 text-lg">
              2. Subsidy Guarantee
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Under PM Surya Ghar Muft Bijli Yojana, residential consumers get ₹30,000
              for 1kW, ₹60,000 for 2kW, and ₹78,000 for 3kW and above.
            </p>
          </div>

          <div className="bg-white p-7 rounded-3xl border border-slate-200/90 shadow-sm space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center">
              <TrendingUp className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900 text-lg">
              3. Rapid Payback
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              With current electricity tariffs in MP, most solar setups recover their
              entire capital investment in 3 to 4 years, followed by 20+ years of free electricity.
            </p>
          </div>
        </div>

        {/* FAQs */}
        <div className="space-y-8 pt-8 border-t border-slate-200">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Calculator FAQs
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Common questions about our simulation models and tariffs.
            </p>
          </div>
          <FaqAccordion faqs={calculatorFaqs} />
        </div>
      </div>
    </div>
  );
}
