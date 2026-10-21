import { constructMetadata } from "@/lib/seo";
import Link from "next/link";
import {
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  FileText,
  Landmark,
  Wrench,
  Gauge,
  Wallet,
  AlertCircle,
} from "lucide-react";

export const metadata = constructMetadata({
  title: "PM Surya Ghar Subsidy Guide UP & Ghaziabad 2026 | Up to ₹78,000 Direct Subsidy",
  description:
    "Complete official guide to PM Surya Ghar Muft Bijli Yojana in Uttar Pradesh & Ghaziabad. Learn eligibility, documents required, subsidy calculation, and application process with Adina Solar.",
  path: "/subsidy",
});

export default function SubsidyPage() {
  const documents = [
    "Latest Electricity Bill (with active domestic service connection under PVVNL / UPPCL)",
    "Aadhaar Card of the electricity connection owner",
    "Bank Account Passbook / Cancelled Cheque (Aadhaar linked for direct DBT subsidy)",
    "Rooftop Photograph and Consumer Mobile Number linked with Aadhaar",
  ];

  return (
    <div className="py-12 sm:py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-100 text-emerald-900 border border-emerald-200">
            <ShieldCheck className="w-4 h-4 text-emerald-700" />
            <span>PM Surya Ghar: Muft Bijli Yojana (Uttar Pradesh / NCR)</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Claim Up to ₹78,000 Direct Bank Subsidy for Rooftop Solar
          </h1>
          <p className="text-base sm:text-lg text-slate-600">
            The Government of India has allocated massive financial assistance to empower
            1 Crore homes with free solar electricity. Here is how Ghaziabad, Noida, and UP residents
            can claim their subsidy effortlessly.
          </p>
        </div>

        {/* Subsidy Table */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6">
          <h2 className="text-2xl font-bold text-slate-900">
            Subsidy Slabs for Residential Rooftops
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 text-xs uppercase">
                  <th className="py-3 px-4 font-bold">System Capacity</th>
                  <th className="py-3 px-4 font-bold">Approx. Monthly Units</th>
                  <th className="py-3 px-4 font-bold text-emerald-700">Central DBT Subsidy</th>
                  <th className="py-3 px-4 font-bold">Suitable For</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr className="hover:bg-slate-50">
                  <td className="py-4 px-4 font-bold text-slate-900">1 kW System</td>
                  <td className="py-4 px-4 text-slate-600">~120 - 130 Units</td>
                  <td className="py-4 px-4 font-black text-emerald-600 text-base">₹30,000</td>
                  <td className="py-4 px-4 text-xs text-slate-500">1 BHK / Basic Appliances</td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="py-4 px-4 font-bold text-slate-900">2 kW System</td>
                  <td className="py-4 px-4 text-slate-600">~240 - 260 Units</td>
                  <td className="py-4 px-4 font-black text-emerald-600 text-base">₹60,000</td>
                  <td className="py-4 px-4 text-xs text-slate-500">2-3 BHK / 1 AC + Lights + Refrigerator</td>
                </tr>
                <tr className="bg-amber-50/50 hover:bg-amber-50">
                  <td className="py-4 px-4 font-bold text-slate-900">3 kW to 10 kW</td>
                  <td className="py-4 px-4 text-slate-600">360 - 1,200+ Units</td>
                  <td className="py-4 px-4 font-black text-amber-600 text-base">
                    ₹78,000 <span className="text-xs font-normal text-slate-600">(Maximum Capped)</span>
                  </td>
                  <td className="py-4 px-4 text-xs text-slate-700 font-medium">3-4 BHK Villas, Multiple ACs, EV Charging</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 italic">
            * Note: Group Housing Societies (GHS) and Residential Welfare Associations (RWA) receive ₹18,000 per kW up to 500 kW for common utility connections.
          </p>
        </div>

        {/* Documents Required */}
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 space-y-6 shadow-xl">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <FileText className="w-6 h-6 text-amber-400" />
            Documents Required for Registration in Uttar Pradesh (PVVNL)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {documents.map((doc, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 bg-slate-800/80 p-4 rounded-2xl border border-slate-700"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span className="text-sm text-slate-200">{doc}</span>
              </div>
            ))}
          </div>
        </div>

        {/* End-to-End Assistance Banner */}
        <div className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-3xl p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-2xl font-black">
              Let Adina Solar Manage Your Subsidy Filing
            </h3>
            <p className="text-sm text-emerald-100 max-w-xl">
              Don&apos;t waste weeks dealing with portal glitches or DISCOM documentation.
              We take care of technical feasibility, approvals, and DBT processing.
            </p>
          </div>

          <Link
            href="/get-quote"
            className="solar-gradient text-white font-bold py-3.5 px-8 rounded-xl text-sm shadow-lg hover:brightness-105 active:scale-95 transition-all shrink-0 flex items-center gap-2"
          >
            <span>Apply For Subsidy Now</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
