import {
  ShieldCheck,
  Award,
  Zap,
  Headphones,
  CheckCircle2,
  Cpu,
  Layers,
} from "lucide-react";

export function WhyChooseUs() {
  const points = [
    {
      title: "100% Subsidy Assistance",
      desc: "Complete end-to-end guidance from national portal registration to DISCOM approvals and direct bank transfer (DBT) credit.",
      icon: ShieldCheck,
      color: "text-amber-500 bg-amber-500/10",
    },
    {
      title: "Tier-1 N-Type TOPCon Panels",
      desc: "We exclusively install top-rated bifacial modules that generate power from both sides, yielding 10-25% more electricity.",
      icon: Cpu,
      color: "text-emerald-500 bg-emerald-500/10",
    },
    {
      title: "Galvanized High-Wind Mounting",
      desc: "Heavy-duty hot-dip galvanized structures designed to withstand 150 km/h wind speeds with zero rooftop leakage guarantee.",
      icon: Layers,
      color: "text-sky-500 bg-sky-500/10",
    },
    {
      title: "Direct DISCOM Net Metering",
      desc: "Liaison with PVVNL / UPPCL for meter testing, sanction orders, and bidirectional net meter commissioning.",
      icon: Zap,
      color: "text-purple-500 bg-purple-500/10",
    },
    {
      title: "25-Year Performance Warranty",
      desc: "Guaranteed minimum 84.8% power output at Year 25, backed by international third-party warranty insurance.",
      icon: Award,
      color: "text-orange-500 bg-orange-500/10",
    },
    {
      title: "Local 24-Hour Ghaziabad Support",
      desc: "Based at RDC Raj Nagar, Ghaziabad. Our dedicated in-house service engineers resolve plant alerts within 24 business hours.",
      icon: Headphones,
      color: "text-rose-500 bg-rose-500/10",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-50 text-emerald-800 border border-emerald-200">
            The Adina Advantage
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Why Hundreds of Families & Factories in Ghaziabad & UP Choose Adina Solar
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Engineering precision, transparent pricing, and zero compromise on
            tier-1 components make our solar systems reliable for decades.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {points.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className="p-7 rounded-3xl bg-slate-50/70 border border-slate-100 hover:border-amber-300 hover:bg-white hover:shadow-xl transition-all group"
              >
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-5 ${p.color} group-hover:scale-110 transition-transform`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  {p.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {p.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
