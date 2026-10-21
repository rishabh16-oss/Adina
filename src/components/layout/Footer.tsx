import Link from "next/link";
import {
  Sun,
  MapPin,
  Phone,
  Mail,
  Clock,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl solar-gradient flex items-center justify-center text-white">
                <Sun className="w-5 h-5 stroke-[2.2]" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                ADINA <span className="text-amber-400">SOLAR</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Adina Solar Solutions is Ghaziabad & Delhi NCR&apos;s leading solar EPC engineering
              company. We deliver high-efficiency rooftop and ground-mounted solar
              power systems for homes, factories, and commercial spaces across Uttar Pradesh.
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              <span className="inline-flex items-center gap-1.5 text-xs bg-slate-900 border border-slate-700 text-amber-300 px-3 py-1.5 rounded-lg">
                <ShieldCheck className="w-4 h-4 text-amber-400" />
                <span>MNRE Empanelled Channel</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs bg-slate-900 border border-slate-700 text-emerald-300 px-3 py-1.5 rounded-lg">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>PVVNL / UPPCL Net Metering</span>
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="hover:text-amber-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-amber-400 transition-colors">
                  Project Portfolio
                </Link>
              </li>
              <li>
                <Link href="/solar-calculator" className="hover:text-amber-400 transition-colors">
                  Solar Savings Calculator
                </Link>
              </li>
              <li>
                <Link href="/subsidy" className="hover:text-amber-400 transition-colors">
                  PM Surya Ghar Subsidy
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-amber-400 transition-colors">
                  Solar Articles & Guide
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-amber-400 transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
            </ul>
          </div>

          {/* Solar Services */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
              Our Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/services/residential-rooftop-solar"
                  className="hover:text-amber-400 transition-colors"
                >
                  Residential Rooftop Solar
                </Link>
              </li>
              <li>
                <Link
                  href="/services/commercial-industrial-solar"
                  className="hover:text-amber-400 transition-colors"
                >
                  Commercial & Industrial Solar
                </Link>
              </li>
              <li>
                <Link
                  href="/services/solar-agricultural-pumps"
                  className="hover:text-amber-400 transition-colors"
                >
                  Solar Water Pumps (PM KUSUM)
                </Link>
              </li>
              <li>
                <Link
                  href="/services/solar-water-heaters"
                  className="hover:text-amber-400 transition-colors"
                >
                  Solar Water Heating
                </Link>
              </li>
              <li>
                <Link
                  href="/services/solar-maintenance-amc"
                  className="hover:text-amber-400 transition-colors"
                >
                  Solar AMC & Cleaning
                </Link>
              </li>
              <li>
                <Link href="/get-quote" className="text-amber-400 hover:underline font-medium">
                  Request Free Feasibility →
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
              Ghaziabad Head Office
            </h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <span>
                  Plot 42, RDC Raj Nagar, Ghaziabad, Uttar Pradesh 201002
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-amber-400 shrink-0" />
                <a
                  href="tel:+919826012345"
                  className="hover:text-white transition-colors"
                >
                  +91 98260 12345
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-amber-400 shrink-0" />
                <a
                  href="mailto:contact@adinasolar.com"
                  className="hover:text-white transition-colors"
                >
                  contact@adinasolar.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-amber-400 shrink-0" />
                <span>Mon - Sat: 9:30 AM - 7:30 PM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Regional Coverage Strip */}
        <div className="pt-8 pb-4 border-t border-slate-800 text-xs">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <span className="text-slate-400 font-semibold uppercase tracking-wider text-[11px]">
              Regional Solar EPC Coverage:
            </span>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-slate-400">
              <Link href="/locations/ghaziabad" className="hover:text-amber-400 transition-colors">
                Ghaziabad
              </Link>
              <span>•</span>
              <Link href="/locations/noida" className="hover:text-amber-400 transition-colors">
                Noida
              </Link>
              <span>•</span>
              <Link href="/locations/greater-noida" className="hover:text-amber-400 transition-colors">
                Greater Noida
              </Link>
              <span>•</span>
              <Link href="/locations/meerut" className="hover:text-amber-400 transition-colors">
                Meerut
              </Link>
              <span>•</span>
              <Link href="/locations/delhi-ncr" className="hover:text-amber-400 transition-colors">
                Delhi NCR
              </Link>
              <span>•</span>
              <Link href="/locations/hapur" className="hover:text-amber-400 transition-colors">
                Hapur & Pilkhuwa
              </Link>
              <span>•</span>
              <Link href="/locations" className="text-amber-400 hover:underline font-semibold">
                All Locations &rarr;
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {currentYear} Adina Solar Solutions Pvt. Ltd. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-slate-400">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-slate-400">
              Terms & Conditions
            </Link>
            <Link href="/admin/login" className="hover:text-slate-400">
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
