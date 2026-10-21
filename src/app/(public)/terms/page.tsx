import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Terms & Conditions | Adina Solar Solutions",
  description: "Terms and conditions of service for solar installations by Adina Solar Solutions Pvt. Ltd.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <div className="py-12 sm:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 bg-white p-8 sm:p-12 rounded-3xl border border-slate-200">
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900">
          Terms & Conditions
        </h1>
        <p className="text-xs text-slate-400">
          Last Updated: February 2026
        </p>

        <div className="prose prose-slate text-sm text-slate-700 leading-relaxed space-y-4">
          <h2 className="text-lg font-bold text-slate-900 pt-2">1. Scope of Quotations & Estimates</h2>
          <p>
            All figures generated via our online solar calculator or preliminary quote forms represent estimated generation, cost, and savings based on regional averages for Central India. Binding technical and commercial proposals are issued only following physical or verified aerial site survey of the rooftop.
          </p>

          <h2 className="text-lg font-bold text-slate-900 pt-2">2. Government Subsidies</h2>
          <p>
            Subsidies under PM Surya Ghar Muft Bijli Yojana or PM KUSUM are governed by the Ministry of New and Renewable Energy (MNRE) and the respective state DISCOMs. While Adina Solar acts as your facilitator, final disbursement is directly executed by the government to the consumer&apos;s verified bank account.
          </p>

          <h2 className="text-lg font-bold text-slate-900 pt-2">3. Warranties & Guarantee</h2>
          <p>
            Solar PV modules carry a standard 25 to 30 year linear performance warranty as supplied by the module manufacturers. Inverters typically carry 5 to 10 year manufacturer warranties. Adina Solar provides comprehensive workmanship and maintenance support per the contract terms.
          </p>

          <h2 className="text-lg font-bold text-slate-900 pt-2">4. Jurisdiction</h2>
          <p>
            Any disputes arising out of contracts or services provided by Adina Solar Solutions Pvt. Ltd. shall be subject exclusively to the courts of Ghaziabad, Uttar Pradesh, India.
          </p>
        </div>
      </div>
    </div>
  );
}
