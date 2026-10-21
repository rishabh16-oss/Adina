import { getFaqs } from "@/services/content.service";
import { constructMetadata } from "@/lib/seo";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { FaqJsonLd } from "@/components/seo/JsonLd";
import Link from "next/link";
import { HelpCircle, ArrowRight, MessageCircle } from "lucide-react";

export const metadata = constructMetadata({
  title: "Frequently Asked Questions | Rooftop Solar in Ghaziabad UP",
  description:
    "Got questions about solar subsidies, PVVNL net metering, panel lifespans, and ROI? Find clear answers from Adina Solar Solutions engineers.",
  path: "/faq",
});

export default async function FaqPage() {
  const faqs = await getFaqs();

  return (
    <div className="py-12 sm:py-20">
      <FaqJsonLd faqs={faqs} />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-900 border border-amber-200">
            <HelpCircle className="w-3.5 h-3.5 text-amber-600" />
            <span>Got Questions? We Have Answers.</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Frequently Asked Questions
          </h1>
          <p className="text-base sm:text-lg text-slate-600">
            Clear, transparent details about solar panel installation, government
            subsidies, DISCOM net metering (PVVNL / UPPCL), and warranties in Uttar Pradesh &amp; NCR.
          </p>
        </div>

        <FaqAccordion faqs={faqs} />

        {/* Still have questions card */}
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-10 text-center space-y-4 shadow-xl border border-slate-800">
          <h3 className="text-2xl font-bold">Have a specific question not listed here?</h3>
          <p className="text-xs sm:text-sm text-slate-400 max-w-md mx-auto">
            Our solar technical advisors are available on call and WhatsApp to assist
            with rooftop sizing, structural calculations, and subsidy rules.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href="https://wa.me/919826012345"
              target="_blank"
              rel="noreferrer"
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-6 rounded-xl text-sm flex items-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Ask on WhatsApp</span>
            </a>
            <Link
              href="/contact"
              className="bg-white hover:bg-amber-50 text-slate-900 font-bold py-3 px-6 rounded-xl text-sm transition-colors flex items-center gap-2"
            >
              <span>Contact Office</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
