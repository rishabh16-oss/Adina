import Link from "next/link";
import {
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Landmark,
  FileText,
  Wrench,
  Gauge,
  Wallet,
} from "lucide-react";

export function SubsidySection() {
  const steps = [
    {
      num: "01",
      title: "National Portal Registration",
      desc: "We register your consumer connection on the official PM Surya Ghar portal with your electricity bill and Aadhaar.",
      icon: FileText,
    },
    {
      num: "02",
      title: "DISCOM Feasibility Approval",
      desc: "Our liaison engineers secure technical feasibility clearance from PVVNL / UPPCL for Ghaziabad & NCR.",
      icon: Landmark,
    },
    {
      num: "03",
      title: "Turnkey Installation",
      desc: "Adina Solar deploys Tier-1 bifacial panels, galvanized high-wind structure, and smart inverters within 7-10 days.",
      icon: Wrench,
    },
    {
      num: "04",
      title: "Net Meter Commissioning",
      desc: "DISCOM tests the system, installs bidirectional net meter, and issues the official Commissioning Certificate.",
      icon: Gauge,
    },
    {
      num: "05",
      title: "Direct DBT Bank Credit",
      desc: "Government releases the subsidy directly to your bank account within 30 days of certificate upload.",
      icon: Wallet,
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white via-amber-500/5 to-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-500/10 text-amber-800 border border-amber-500/20">
            <ShieldCheck className="w-4 h-4 text-amber-600" />
            <span>Government of India Scheme</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            PM Surya Ghar: Muft Bijli Yojana in Uttar Pradesh (Ghaziabad)
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Get up to ₹78,000 credited directly to your bank account with zero
            paperwork headache. Adina Solar manages your application from start to finish.
          </p>
        </div>

        {/* Subsidy Slabs Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="bg-white rounded-3xl p-7 border-2 border-slate-200/90 shadow-sm hover:shadow-lg transition-all text-center space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Entry Residential
            </span>
            <div className="text-3xl font-black text-slate-900">1 kW System</div>
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200">
              <div className="text-xs font-semibold text-amber-800">
                Direct DBT Subsidy
              </div>
              <div className="text-2xl font-black text-amber-950">₹30,000</div>
            </div>
            <p className="text-xs text-slate-500">
              Ideal for small households consuming up to 100-120 units monthly.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-7 border-2 border-slate-200/90 shadow-sm hover:shadow-lg transition-all text-center space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Mid-Size Household
            </span>
            <div className="text-3xl font-black text-slate-900">2 kW System</div>
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200">
              <div className="text-xs font-semibold text-amber-800">
                Direct DBT Subsidy
              </div>
              <div className="text-2xl font-black text-amber-950">₹60,000</div>
            </div>
            <p className="text-xs text-slate-500">
              Ideal for 2-3 BHK homes consuming 200-250 units monthly.
            </p>
          </div>

          <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-7 border-2 border-amber-500 shadow-xl text-center space-y-4 text-white relative">
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-amber-500 text-slate-950 text-[11px] font-black uppercase px-3 py-1 rounded-full shadow-md">
              Most Popular
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
              Standard & High Consumption
            </span>
            <div className="text-3xl font-black text-white">3 kW to 10 kW</div>
            <div className="p-4 rounded-2xl bg-amber-500/20 border border-amber-500/30">
              <div className="text-xs font-semibold text-amber-300">
                Maximum Direct DBT Subsidy
              </div>
              <div className="text-3xl font-black text-amber-400">₹78,000</div>
            </div>
            <p className="text-xs text-slate-300">
              Powers multiple ACs, refrigerators, water motors, and EV chargers.
            </p>
          </div>
        </div>

        {/* 5-Step Process Timeline */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-100">
          <h3 className="text-xl sm:text-2xl font-bold text-slate-900 text-center mb-10">
            How Adina Solar Simplifies Your Subsidy & Installation
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {steps.map((s, idx) => {
              const Icon = s.icon;
              return (
                <div key={s.num} className="relative text-center space-y-3">
                  <div className="w-14 h-14 rounded-2xl bg-amber-500/10 text-amber-600 flex items-center justify-center mx-auto shadow-xs border border-amber-500/20">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="inline-block text-xs font-black text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md">
                    Step {s.num}
                  </span>
                  <h4 className="text-sm font-bold text-slate-900">{s.title}</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {s.desc}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-10 pt-8 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-slate-500 text-center sm:text-left">
              * Note: Subsidy is applicable to grid-tied residential connections under PVVNL / UPPCL.
            </div>
            <Link
              href="/subsidy"
              className="inline-flex items-center gap-2 solar-gradient text-white text-sm font-bold px-6 py-3 rounded-xl shadow-md hover:brightness-105 active:scale-95 transition-all"
            >
              <span>Read Full UP Subsidy Guide</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
