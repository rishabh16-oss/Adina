"use client";

import { useState } from "react";
import { updateLeadStatusAction, addLeadNoteAction } from "@/actions/lead.actions";
import { formatDate, formatCurrency } from "@/lib/utils";
import { LeadStatus } from "@/types";
import {
  Users,
  Search,
  Phone,
  Mail,
  MapPin,
  Calendar,
  MessageSquare,
  FileDown,
  CheckCircle2,
  Clock,
  Send,
  Plus,
} from "lucide-react";

interface Lead {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  city: string | null;
  customerType: string | null;
  monthlyBill: number | null;
  roofArea: number | null;
  message: string | null;
  source: string | null;
  status: string;
  createdAt: Date | string;
  notes: { id: string; body: string; createdAt: Date | string }[];
}

export function LeadManager({ initialLeads }: { initialLeads: Lead[] }) {
  const [leads, setLeads] = useState<Lead[]>(initialLeads);
  const [activeTab, setActiveTab] = useState<string>("ALL");
  const [search, setSearch] = useState<string>("");
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [newNote, setNewNote] = useState<string>("");
  const [isSubmittingNote, setIsSubmittingNote] = useState(false);

  const statuses: { id: string; label: string }[] = [
    { id: "ALL", label: "All Leads" },
    { id: "NEW", label: "New" },
    { id: "CONTACTED", label: "Contacted" },
    { id: "SITE_VISIT", label: "Site Visit" },
    { id: "QUOTED", label: "Quoted" },
    { id: "WON", label: "Won" },
    { id: "LOST", label: "Lost" },
  ];

  const statusColors: Record<string, string> = {
    NEW: "bg-sky-500/10 text-sky-400 border-sky-500/30",
    CONTACTED: "bg-amber-500/10 text-amber-400 border-amber-500/30",
    SITE_VISIT: "bg-purple-500/10 text-purple-400 border-purple-500/30",
    QUOTED: "bg-blue-500/10 text-blue-400 border-blue-500/30",
    WON: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
    LOST: "bg-red-500/10 text-red-400 border-red-500/30",
  };

  const filteredLeads = leads.filter((lead) => {
    const matchesTab = activeTab === "ALL" || lead.status === activeTab;
    const matchesSearch =
      search === "" ||
      lead.name.toLowerCase().includes(search.toLowerCase()) ||
      lead.phone.includes(search) ||
      (lead.city && lead.city.toLowerCase().includes(search.toLowerCase()));
    return matchesTab && matchesSearch;
  });

  async function handleStatusChange(leadId: string, newStatus: LeadStatus) {
    // Optimistic update
    setLeads((prev) =>
      prev.map((l) => (l.id === leadId ? { ...l, status: newStatus } : l))
    );

    if (selectedLead?.id === leadId) {
      setSelectedLead((prev) => (prev ? { ...prev, status: newStatus } : null));
    }

    await updateLeadStatusAction(leadId, newStatus);
  }

  async function handleAddNote(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedLead || !newNote.trim()) return;

    setIsSubmittingNote(true);
    const res = await addLeadNoteAction(selectedLead.id, newNote);
    setIsSubmittingNote(false);

    if (res.success) {
      const noteObj = {
        id: `temp-${Date.now()}`,
        body: newNote,
        createdAt: new Date().toISOString(),
      };

      setLeads((prev) =>
        prev.map((l) =>
          l.id === selectedLead.id
            ? { ...l, notes: [noteObj, ...l.notes] }
            : l
        )
      );

      setSelectedLead((prev) =>
        prev ? { ...prev, notes: [noteObj, ...prev.notes] } : null
      );

      setNewNote("");
    }
  }

  function exportCSV() {
    const headers = [
      "ID",
      "Name",
      "Phone",
      "Email",
      "City",
      "Customer Type",
      "Monthly Bill",
      "Roof Area",
      "Source",
      "Status",
      "Date",
    ];

    const rows = filteredLeads.map((l) => [
      `"${l.id}"`,
      `"${l.name}"`,
      `"${l.phone}"`,
      `"${l.email || ""}"`,
      `"${l.city || ""}"`,
      `"${l.customerType || ""}"`,
      `"${l.monthlyBill || ""}"`,
      `"${l.roofArea || ""}"`,
      `"${l.source || ""}"`,
      `"${l.status}"`,
      `"${new Date(l.createdAt).toLocaleDateString()}"`,
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `adina_solar_leads_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  return (
    <div className="space-y-6">
      {/* Controls & Filter Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Status Tabs */}
        <div className="flex flex-wrap gap-1.5 bg-slate-950 p-1.5 rounded-2xl border border-slate-800">
          {statuses.map((tab) => {
            const count =
              tab.id === "ALL"
                ? leads.length
                : leads.filter((l) => l.status === tab.id).length;
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                  isActive
                    ? "bg-amber-500 text-slate-950 shadow-sm"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                    isActive ? "bg-slate-950 text-amber-400" : "bg-slate-800 text-slate-400"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search & Export Buttons */}
        <div className="flex items-center gap-3">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search by name, phone..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>

          <button
            onClick={exportCSV}
            className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold px-3.5 py-2 rounded-xl border border-slate-700 transition-colors"
          >
            <FileDown className="w-4 h-4 text-amber-400" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Leads Table + Details Drawer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Leads Table */}
        <div className={`${selectedLead ? "lg:col-span-7" : "lg:col-span-12"} bg-slate-950 border border-slate-800 rounded-3xl p-6 overflow-hidden`}>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 uppercase text-[10px]">
                  <th className="pb-3 font-semibold">Customer</th>
                  <th className="pb-3 font-semibold">Contact / City</th>
                  <th className="pb-3 font-semibold">Requirement</th>
                  <th className="pb-3 font-semibold">Status</th>
                  <th className="pb-3 font-semibold text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {filteredLeads.map((lead) => {
                  const isSelected = selectedLead?.id === lead.id;
                  return (
                    <tr
                      key={lead.id}
                      onClick={() => setSelectedLead(lead)}
                      className={`cursor-pointer transition-colors ${
                        isSelected
                          ? "bg-amber-500/10 border-l-2 border-amber-500"
                          : "hover:bg-slate-900/50"
                      }`}
                    >
                      <td className="py-3.5 px-2">
                        <div className="font-bold text-white text-sm">
                          {lead.name}
                        </div>
                        <span className="text-[10px] text-slate-500">
                          {formatDate(lead.createdAt)} · {lead.source}
                        </span>
                      </td>

                      <td className="py-3.5 px-2">
                        <div className="text-slate-300 font-medium">
                          {lead.phone}
                        </div>
                        <div className="text-[11px] text-slate-500">
                          {lead.city || "Ghaziabad"}
                        </div>
                      </td>

                      <td className="py-3.5 px-2">
                        {lead.monthlyBill ? (
                          <div className="text-amber-400 font-semibold">
                            {formatCurrency(lead.monthlyBill)}/mo
                          </div>
                        ) : (
                          <div className="text-slate-400">General Inquiry</div>
                        )}
                        {lead.roofArea && (
                          <div className="text-[10px] text-slate-500">
                            {lead.roofArea} sq. ft. roof
                          </div>
                        )}
                      </td>

                      <td className="py-3.5 px-2">
                        <select
                          value={lead.status}
                          onClick={(e) => e.stopPropagation()}
                          onChange={(e) =>
                            handleStatusChange(lead.id, e.target.value as LeadStatus)
                          }
                          className={`text-[10px] font-bold px-2 py-1 rounded-lg border bg-slate-900 focus:outline-none cursor-pointer ${
                            statusColors[lead.status] || "text-slate-400 border-slate-700"
                          }`}
                        >
                          <option value="NEW">NEW</option>
                          <option value="CONTACTED">CONTACTED</option>
                          <option value="SITE_VISIT">SITE VISIT</option>
                          <option value="QUOTED">QUOTED</option>
                          <option value="WON">WON</option>
                          <option value="LOST">LOST</option>
                        </select>
                      </td>

                      <td className="py-3.5 px-2 text-right">
                        <button
                          onClick={() => setSelectedLead(lead)}
                          className="text-amber-400 hover:text-amber-300 font-semibold text-[11px]"
                        >
                          {isSelected ? "Open" : "View"}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {filteredLeads.length === 0 && (
            <div className="text-center py-12 text-slate-500 text-xs">
              No leads match your current filter or search criteria.
            </div>
          )}
        </div>

        {/* Lead Details & Activity Timeline Drawer */}
        {selectedLead && (
          <div className="lg:col-span-5 bg-slate-950 border border-slate-800 rounded-3xl p-6 space-y-6 animate-in fade-in">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <h3 className="text-lg font-bold text-white">
                  {selectedLead.name}
                </h3>
                <span className="text-xs text-slate-500">
                  Lead ID: {selectedLead.id.slice(0, 10)}...
                </span>
              </div>
              <button
                onClick={() => setSelectedLead(null)}
                className="text-xs text-slate-400 hover:text-white"
              >
                ✕ Close
              </button>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-2">
              <a
                href={`tel:${selectedLead.phone}`}
                className="flex items-center justify-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold py-2.5 rounded-xl border border-slate-700 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-amber-400" />
                <span>Call Customer</span>
              </a>
              <a
                href={`https://wa.me/${selectedLead.phone.replace(/[^0-9]/g, "")}?text=Hello%20${encodeURIComponent(selectedLead.name)},%20thank%20you%20for%20contacting%20Adina%20Solar`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold py-2.5 rounded-xl transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>

            {/* Details Summary */}
            <div className="bg-slate-900 rounded-2xl p-4 text-xs space-y-2 border border-slate-800">
              <div className="flex justify-between">
                <span className="text-slate-400">Phone:</span>
                <span className="font-semibold text-white">{selectedLead.phone}</span>
              </div>
              {selectedLead.email && (
                <div className="flex justify-between">
                  <span className="text-slate-400">Email:</span>
                  <span className="font-semibold text-white">{selectedLead.email}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-slate-400">City / Location:</span>
                <span className="font-semibold text-white">{selectedLead.city || "Ghaziabad"}</span>
              </div>
              {selectedLead.customerType && (
                <div className="flex justify-between">
                  <span className="text-slate-400">Type:</span>
                  <span className="font-semibold text-amber-400">{selectedLead.customerType}</span>
                </div>
              )}
              {selectedLead.monthlyBill && (
                <div className="flex justify-between">
                  <span className="text-slate-400">Monthly Bill:</span>
                  <span className="font-semibold text-emerald-400">{formatCurrency(selectedLead.monthlyBill)}</span>
                </div>
              )}
              {selectedLead.roofArea && (
                <div className="flex justify-between">
                  <span className="text-slate-400">Roof Area:</span>
                  <span className="font-semibold text-white">{selectedLead.roofArea} sq. ft.</span>
                </div>
              )}
              {selectedLead.message && (
                <div className="pt-2 border-t border-slate-800">
                  <span className="text-slate-400 block mb-1">Customer Note:</span>
                  <p className="text-slate-300 italic bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                    &ldquo;{selectedLead.message}&rdquo;
                  </p>
                </div>
              )}
            </div>

            {/* Add Activity Note */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-amber-400" />
                <span>Internal Notes & Follow-up History</span>
              </h4>

              <form onSubmit={handleAddNote} className="space-y-2">
                <textarea
                  rows={2}
                  required
                  placeholder="Add a progress update, site visit outcome, or quote note..."
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl p-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500 resize-none"
                />
                <button
                  type="submit"
                  disabled={isSubmittingNote}
                  className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-2 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all disabled:opacity-50"
                >
                  <Send className="w-3 h-3" />
                  <span>{isSubmittingNote ? "Adding Note..." : "Save Note"}</span>
                </button>
              </form>

              {/* Notes List */}
              <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {selectedLead.notes.map((note) => (
                  <div
                    key={note.id}
                    className="bg-slate-900 p-3 rounded-xl border border-slate-800 text-xs space-y-1"
                  >
                    <div className="text-[10px] text-slate-500">
                      {formatDate(note.createdAt)}
                    </div>
                    <p className="text-slate-200">{note.body}</p>
                  </div>
                ))}
                {selectedLead.notes.length === 0 && (
                  <div className="text-[11px] text-slate-500 text-center py-3">
                    No notes recorded yet.
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
