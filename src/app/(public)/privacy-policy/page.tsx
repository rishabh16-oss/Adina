import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Privacy Policy | Adina Solar Solutions",
  description: "Privacy Policy of Adina Solar Solutions Pvt. Ltd., aligned with the Digital Personal Data Protection Act, 2023.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <div className="py-12 sm:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 bg-white p-8 sm:p-12 rounded-3xl border border-slate-200">
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900">
          Privacy Policy
        </h1>
        <p className="text-xs text-slate-400">
          Last Updated: February 2026 · Aligned with Digital Personal Data Protection Act, 2023 (DPDPA)
        </p>

        <div className="prose prose-slate text-sm text-slate-700 leading-relaxed space-y-4">
          <p>
            At <strong>Adina Solar Solutions Pvt. Ltd.</strong> (&quot;Adina Solar&quot;, &quot;we&quot;, &quot;our&quot;),
            we respect your personal privacy and are committed to protecting the personal data you share with us.
          </p>

          <h2 className="text-lg font-bold text-slate-900 pt-2">1. Data We Collect</h2>
          <p>
            When you request a quotation, use our solar calculator, or submit a contact inquiry, we collect:
          </p>
          <ul className="list-disc list-inside space-y-1">
            <li>Full Name and Contact Mobile Number</li>
            <li>Email address and City / Location in Uttar Pradesh / Delhi NCR</li>
            <li>Approximate monthly electricity bill amount and roof dimensions</li>
            <li>Electricity Consumer Number (only when you authorize us to apply for DISCOM net metering)</li>
          </ul>

          <h2 className="text-lg font-bold text-slate-900 pt-2">2. Purpose of Collection</h2>
          <p>
            Your information is strictly utilized to:
          </p>
          <ul className="list-disc list-inside space-y-1">
            <li>Generate customized engineering solar sizing and savings quotations.</li>
            <li>Schedule on-site solar feasibility assessments.</li>
            <li>Assist you with PM Surya Ghar Muft Bijli Yojana national portal registration upon your consent.</li>
            <li>Process DISCOM (PVVNL / UPPCL) net-metering sanctions.</li>
          </ul>

          <h2 className="text-lg font-bold text-slate-900 pt-2">3. Zero Third-Party Selling</h2>
          <p>
            We do not sell, rent, or trade your personal information to third-party telemarketers or advertisers. Data is shared exclusively with relevant government and utility authorities (e.g. National Solar Portal, DISCOM) strictly as necessary to execute your solar installation.
          </p>

          <h2 className="text-lg font-bold text-slate-900 pt-2">4. Grievance Officer</h2>
          <p>
            For any queries or requests to review or delete your data, please contact our Data Grievance Officer at:
            <br />
            <strong>Adina Solar Solutions Pvt. Ltd.</strong>
            <br />
            Plot 42, RDC Raj Nagar, Ghaziabad, UP 201002
            <br />
            Email: <a href="mailto:privacy@adinasolar.com" className="text-amber-600 underline">privacy@adinasolar.com</a>
          </p>
        </div>
      </div>
    </div>
  );
}
