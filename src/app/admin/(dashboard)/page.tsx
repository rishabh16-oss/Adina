import { getLeadStats, getLeads } from "@/services/lead.service";
import { formatDate } from "@/lib/utils";
import Link from "next/link";
import {
  Users,
  Zap,
  TrendingUp,
  Award,
  ArrowRight,
  Clock,
  Phone,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

export default async function AdminDashboardOverview() {
  const [stats, recentLeadsData] = await Promise.all([
    getLeadStats(),
    getLeads({ limit: 6 }),
  ]);

  const cards = [
    {
      title: "Total Leads",
      value: stats.total,
      sub: "All inquiries & quotes",
      icon: Users,
      color: "text-amber-400 bg-amber-500/10 border-amber-500/20",
    },
    {
      title: "New Incoming Leads",
      value: stats.newLeads,
      sub: "Awaiting first response",
      icon: Clock,
      color: "text-sky-400 bg-sky-500/10 border-sky-500/20",
    },
    {
      title: "Site Visits Scheduled",
      value: stats.siteVisit,
      sub: "Engineering survey stage",
      icon: Zap,
      color: "text-purple-400 bg-purple-500/10 border-purple-500/20",
    },
    {
      title: "Won Contracts",
      value: stats.won,
      sub: `${stats.conversionRate}% Conversion Rate`,
      icon: Award,
      color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
    },
  ];

  const statusColors: Record<string, string> = {
    NEW: "bg-sky-500/10 text-sky-400 border-sky-500/20",
    CONTACTED: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    SITE_VISIT: "bg-purple-500/10 text-purple-400 border-purple-500/20",
    QUOTED: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    WON: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    LOST: "bg-red-500/10 text-red-400 border-red-500/20",
  };

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Solar Operations Dashboard
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Real-time pipeline overview for Adina Solar Solutions (Ghaziabad &amp; UP).
          </p>
        </div>

        <Link
          href="/admin/leads"
          className="solar-gradient text-white text-xs sm:text-sm font-bold px-4 py-2.5 rounded-xl shadow-md flex items-center gap-1.5 self-start hover:brightness-105 active:scale-95 transition-all"
        >
          <span>Open Full CRM Pipeline</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <div
              key={c.title}
              className="bg-slate-950/70 border border-slate-800 rounded-3xl p-6 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400 font-medium">
                  {c.title}
                </span>
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center border ${c.color}`}
                >
                  <Icon className="w-4 h-4" />
                </div>
              </div>

              <div className="text-3xl font-black text-white">{c.value}</div>
              <div className="text-[11px] text-slate-500">{c.sub}</div>
            </div>
          );
        })}
      </div>

      {/* Recent Leads Table */}
      <div className="bg-slate-950/70 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-white">Recent Incoming Leads</h2>
            <p className="text-xs text-slate-400">
              Latest inquiries from Contact Form, Calculator, and Quote generator.
            </p>
          </div>
          <Link
            href="/admin/leads"
            className="text-xs font-semibold text-amber-400 hover:underline flex items-center gap-1"
          >
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 uppercase text-[10px]">
                <th className="pb-3 font-semibold">Customer</th>
                <th className="pb-3 font-semibold">Phone / City</th>
                <th className="pb-3 font-semibold">Source</th>
                <th className="pb-3 font-semibold">Status</th>
                <th className="pb-3 font-semibold">Date</th>
                <th className="pb-3 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {recentLeadsData.leads.map((lead) => (
                <tr key={lead.id} className="hover:bg-slate-900/50">
                  <td className="py-3.5">
                    <div className="font-bold text-white text-sm">{lead.name}</div>
                    {lead.customerType && (
                      <span className="text-[10px] text-slate-400">
                        {lead.customerType}
                      </span>
                    )}
                  </td>
                  <td className="py-3.5">
                    <a
                      href={`tel:${lead.phone}`}
                      className="text-slate-300 hover:text-amber-400 flex items-center gap-1 font-medium"
                    >
                      <Phone className="w-3 h-3 text-amber-400" />
                      <span>{lead.phone}</span>
                    </a>
                    <span className="text-[11px] text-slate-500">
                      {lead.city || "Ghaziabad"}
                    </span>
                  </td>
                  <td className="py-3.5">
                    <span className="bg-slate-800 text-slate-300 px-2 py-0.5 rounded text-[10px]">
                      {lead.source}
                    </span>
                  </td>
                  <td className="py-3.5">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${
                        statusColors[lead.status] || "bg-slate-800 text-slate-400"
                      }`}
                    >
                      {lead.status}
                    </span>
                  </td>
                  <td className="py-3.5 text-slate-400">
                    {formatDate(lead.createdAt)}
                  </td>
                  <td className="py-3.5 text-right">
                    <Link
                      href="/admin/leads"
                      className="text-amber-400 hover:underline font-semibold"
                    >
                      Manage →
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
