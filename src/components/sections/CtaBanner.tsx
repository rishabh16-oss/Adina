import Link from "next/link";
import { ArrowRight, Phone, MessageCircle, ShieldCheck } from "lucide-react";

export function CtaBanner() {
  return (
    <section className="py-16 bg-gradient-to-r from-amber-500 via-amber-600 to-orange-600 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.2),transparent_50%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-white">
              <ShieldCheck className="w-4 h-4" />
              Limited-Time Central Government Allocation
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              Ready to Slash Your Power Bill & Secure ₹78,000 Subsidy?
            </h2>
            <p className="text-sm sm:text-base text-amber-100">
              Schedule a complimentary 3D rooftop shadow survey with our solar
              engineers in Ghaziabad, Noida, and Delhi NCR.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <Link
              href="/get-quote"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-slate-950 text-white font-bold px-7 py-4 rounded-2xl text-sm shadow-xl hover:bg-slate-900 active:scale-95 transition-all"
            >
              <span>Get Free Site Survey</span>
              <ArrowRight className="w-4 h-4 text-amber-400" />
            </Link>

            <a
              href="https://wa.me/919826012345?text=Hi%20Adina%20Solar,%20I%20want%20to%20apply%20for%20rooftop%20solar%20subsidy"
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white text-slate-900 font-bold px-6 py-4 rounded-2xl text-sm shadow-xl hover:bg-amber-50 active:scale-95 transition-all"
            >
              <MessageCircle className="w-4 h-4 text-emerald-600" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
