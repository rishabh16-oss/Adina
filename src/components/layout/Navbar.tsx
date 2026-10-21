"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sun,
  Phone,
  MessageCircle,
  Menu,
  X,
  ChevronDown,
  Calculator,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdown, setServicesDropdown] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    {
      name: "Services",
      href: "/services",
      dropdown: [
        { name: "Residential Rooftop Solar", href: "/services/residential-rooftop-solar" },
        { name: "Commercial & Industrial", href: "/services/commercial-industrial-solar" },
        { name: "Solar Water Pumps (PM KUSUM)", href: "/services/solar-agricultural-pumps" },
        { name: "Solar Water Heaters", href: "/services/solar-water-heaters" },
        { name: "Solar AMC & Maintenance", href: "/services/solar-maintenance-amc" },
      ],
    },
    { name: "Projects", href: "/projects" },
    { name: "Locations", href: "/locations" },
    { name: "Calculator", href: "/solar-calculator", badge: "Instant ROI" },
    { name: "PM Subsidy", href: "/subsidy", highlight: true },
    { name: "Blog", href: "/blog" },
    { name: "FAQ", href: "/faq" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full shadow-sm bg-white">
      {/* Top Notification Bar */}
      <div className="bg-slate-900 text-slate-300 text-xs py-2 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 bg-amber-500/20 text-amber-400 font-semibold px-2 py-0.5 rounded-full border border-amber-500/30 text-[11px] whitespace-nowrap">
              <Sun className="w-3 h-3 text-amber-400" />
              PM Surya Ghar Yojana
            </span>
            <span className="hidden sm:inline text-slate-300 text-xs truncate">
              Claim up to <strong className="text-white">₹78,000</strong> direct bank subsidy in Uttar Pradesh (Ghaziabad / NCR)!
            </span>
          </div>
          <div className="flex items-center gap-4 text-xs whitespace-nowrap">
            <a
              href="tel:+919826012345"
              className="flex items-center gap-1.5 hover:text-amber-400 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              <span>+91 98260 12345</span>
            </a>
            <span className="hidden md:inline text-slate-600">|</span>
            <span className="hidden md:inline text-slate-400">
              RDC Raj Nagar, Ghaziabad (UP)
            </span>
            <Link
              href="/admin/login"
              className="text-slate-400 hover:text-white transition-colors text-[11px]"
            >
              Staff Login
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav className="border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 shrink-0 group">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl solar-gradient flex items-center justify-center text-white shadow-md shadow-amber-500/20 group-hover:scale-105 transition-transform">
              <Sun className="w-6 h-6 stroke-[2.2]" />
            </div>
            <div>
              <div className="text-lg sm:text-xl font-black tracking-tight text-slate-900 flex items-center gap-1">
                ADINA <span className="text-amber-500">SOLAR</span>
              </div>
              <p className="text-[10px] tracking-wider font-bold uppercase text-emerald-700">
                Solutions · Ghaziabad
              </p>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-3 xl:gap-5 flex-nowrap justify-center">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;

              if (link.dropdown) {
                return (
                  <div
                    key={link.name}
                    className="relative"
                    onMouseEnter={() => setServicesDropdown(true)}
                    onMouseLeave={() => setServicesDropdown(false)}
                  >
                    <Link
                      href={link.href}
                      className={`flex items-center gap-1 text-xs xl:text-sm font-semibold transition-colors py-2 whitespace-nowrap ${
                        isActive || pathname.startsWith("/services")
                          ? "text-amber-600 font-bold"
                          : "text-slate-700 hover:text-amber-600"
                      }`}
                    >
                      {link.name}
                      <ChevronDown className="w-3.5 h-3.5 opacity-70" />
                    </Link>

                    {servicesDropdown && (
                      <div className="absolute top-full left-0 w-64 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 animate-in fade-in slide-in-from-top-1 z-50">
                        {link.dropdown.map((sub) => (
                          <Link
                            key={sub.name}
                            href={sub.href}
                            className="block px-4 py-2.5 text-xs xl:text-sm text-slate-700 hover:bg-amber-50 hover:text-amber-700 transition-colors font-medium"
                            onClick={() => setServicesDropdown(false)}
                          >
                            {sub.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-xs xl:text-sm font-semibold transition-colors relative py-1 whitespace-nowrap flex items-center ${
                    isActive
                      ? "text-amber-600 font-bold"
                      : "text-slate-700 hover:text-amber-600"
                  }`}
                >
                  {link.name}
                  {link.badge && (
                    <span className="ml-1 px-1.5 py-0.2 text-[9px] font-bold bg-amber-100 text-amber-800 rounded">
                      {link.badge}
                    </span>
                  )}
                  {link.highlight && (
                    <span className="ml-1 px-1.5 py-0.2 text-[9px] font-bold bg-emerald-100 text-emerald-800 rounded">
                      ₹78k
                    </span>
                  )}
                </Link>
              );
            })}
          </div>

          {/* Desktop Right CTA (Single Clean CTA - No duplicate calculator) */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <Link
              href="/get-quote"
              className="inline-flex items-center gap-2 solar-gradient text-white text-xs xl:text-sm font-bold px-4 xl:px-5 py-2.5 rounded-xl shadow-md hover:shadow-lg hover:brightness-105 active:scale-95 transition-all whitespace-nowrap"
            >
              <span>Get Free Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <Link
              href="/get-quote"
              className="solar-gradient text-white text-xs font-semibold px-3 py-2 rounded-lg whitespace-nowrap shadow-sm"
            >
              Get Quote
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-700 hover:bg-slate-100 focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Slide-down Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-100 bg-white px-4 pt-3 pb-6 space-y-3 animate-in fade-in slide-in-from-top-2">
            <div className="grid grid-cols-2 gap-2 pb-2">
              <Link
                href="/get-quote"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-1.5 bg-amber-50 text-amber-900 text-xs font-semibold p-2.5 rounded-lg border border-amber-200"
              >
                <ArrowRight className="w-4 h-4 text-amber-600" />
                <span>Instant Solar Quote</span>
              </Link>
              <Link
                href="/subsidy"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-1.5 bg-emerald-50 text-emerald-900 text-xs font-semibold p-2.5 rounded-lg border border-emerald-200"
              >
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>PM Subsidy ₹78k</span>
              </Link>
            </div>

            <div className="space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-3 py-2 rounded-lg text-sm font-medium ${
                    pathname === link.href
                      ? "bg-amber-50 text-amber-600 font-bold"
                      : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            <div className="pt-3 border-t border-slate-100 space-y-2">
              <a
                href="https://wa.me/919826012345?text=Hi%20Adina%20Solar,%20I'm%20interested%20in%20solar%20installation%20in%20Ghaziabad"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 bg-emerald-600 text-white font-medium py-2.5 rounded-xl text-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>
              <a
                href="tel:+919826012345"
                className="flex items-center justify-center gap-2 bg-slate-900 text-white font-medium py-2.5 rounded-xl text-sm"
              >
                <Phone className="w-4 h-4" />
                <span>Call +91 98260 12345</span>
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
