import { constructMetadata } from "@/lib/seo";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { ShieldCheck, Zap, Sun, Phone } from "lucide-react";

export const metadata = constructMetadata({
  title: "Get a Free Solar Quote | Rooftop Solar in Ghaziabad & UP",
  description:
    "Request a detailed customized solar quotation and 3D shadow analysis report for your home or business in Ghaziabad, Noida, and UP. Claim up to ₹78,000 PM Surya Ghar subsidy.",
  path: "/get-quote",
});

export default function GetQuotePage() {
  return (
    <div className="py-12 sm:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-900 border border-amber-200">
            <Zap className="w-3.5 h-3.5 text-amber-600" />
            <span>Zero-Cost Rooftop Survey & Quote</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
            Get Your Custom Solar Quotation
          </h1>
          <p className="text-base text-slate-600">
            Fill in your property details below to receive a personalized system sizing,
            DISCOM net-metering estimate, and PM Surya Ghar subsidy breakdown.
          </p>
        </div>

        <QuoteForm />

        {/* Reassurance Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center pt-6">
          <div className="p-4 rounded-2xl bg-white border border-slate-200 space-y-1">
            <div className="text-xs font-bold text-slate-900">
              100% Free Feasibility
            </div>
            <div className="text-xs text-slate-500">
              No obligation, zero hidden charges for on-site survey.
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-slate-200 space-y-1">
            <div className="text-xs font-bold text-slate-900">
              Direct Subsidy Assistance
            </div>
            <div className="text-xs text-slate-500">
              Up to ₹78,000 PM Surya Ghar DBT processing included.
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-slate-200 space-y-1">
            <div className="text-xs font-bold text-slate-900">
              Rapid 2-Hour Response
            </div>
            <div className="text-xs text-slate-500">
              Our Ghaziabad technical team will contact you promptly.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
