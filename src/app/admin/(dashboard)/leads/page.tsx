import { getLeads } from "@/services/lead.service";
import { LeadManager } from "@/components/admin/LeadManager";

export default async function AdminLeadsPage() {
  const { leads } = await getLeads({ limit: 100 });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
          Lead Pipeline & CRM
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Track inquiries, update sales pipeline stages, log site visit notes, and export CSV reports.
        </p>
      </div>

      <LeadManager initialLeads={leads as any} />
    </div>
  );
}
