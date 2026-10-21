"use client";

import { useState } from "react";
import { saveSiteSettingsAction } from "@/actions/content.actions";
import { Save, CheckCircle2, Phone, Mail, MapPin, Clock, Bell } from "lucide-react";

export function SettingsEditor({
  initialSettings,
}: {
  initialSettings: Record<string, string>;
}) {
  const [settings, setSettings] = useState(initialSettings);
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setSaved(false);

    const res = await saveSiteSettingsAction(settings);
    setLoading(false);

    if (res.success) {
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    }
  }

  return (
    <form
      onSubmit={handleSave}
      className="bg-slate-950 border border-slate-800 rounded-3xl p-8 max-w-3xl space-y-6"
    >
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-lg font-bold text-white">General Information</h2>
          <p className="text-xs text-slate-400">
            Updates appear globally across Header, Footer, and Contact details.
          </p>
        </div>

        {saved && (
          <span className="text-xs font-bold text-emerald-400 flex items-center gap-1 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Saved Successfully</span>
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center gap-1.5">
            <Phone className="w-3.5 h-3.5 text-amber-400" />
            <span>Direct Phone Desk</span>
          </label>
          <input
            type="text"
            value={settings["phone"] || ""}
            onChange={(e) =>
              setSettings({ ...settings, phone: e.target.value })
            }
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center gap-1.5">
            <Phone className="w-3.5 h-3.5 text-emerald-400" />
            <span>WhatsApp Number (digits)</span>
          </label>
          <input
            type="text"
            value={settings["whatsapp"] || ""}
            onChange={(e) =>
              setSettings({ ...settings, whatsapp: e.target.value })
            }
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center gap-1.5">
            <Mail className="w-3.5 h-3.5 text-amber-400" />
            <span>Public Support Email</span>
          </label>
          <input
            type="email"
            value={settings["email"] || ""}
            onChange={(e) =>
              setSettings({ ...settings, email: e.target.value })
            }
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-amber-400" />
            <span>Business Hours</span>
          </label>
          <input
            type="text"
            value={settings["business_hours"] || ""}
            onChange={(e) =>
              setSettings({ ...settings, business_hours: e.target.value })
            }
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5 text-amber-400" />
          <span>Ghaziabad Head Office Address</span>
        </label>
        <input
          type="text"
          value={settings["address"] || ""}
          onChange={(e) =>
            setSettings({ ...settings, address: e.target.value })
          }
          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center gap-1.5">
          <Bell className="w-3.5 h-3.5 text-amber-400" />
          <span>Top Header Announcement Banner</span>
        </label>
        <input
          type="text"
          value={settings["announcement_banner"] || ""}
          onChange={(e) =>
            setSettings({ ...settings, announcement_banner: e.target.value })
          }
          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
        />
      </div>

      <div className="pt-4 border-t border-slate-800 flex justify-end">
        <button
          type="submit"
          disabled={loading}
          className="solar-gradient text-white font-bold py-3 px-8 rounded-xl text-xs flex items-center gap-2 shadow-lg hover:brightness-105 active:scale-95 transition-all disabled:opacity-50"
        >
          <Save className="w-4 h-4" />
          <span>{loading ? "Saving Settings..." : "Save All Changes"}</span>
        </button>
      </div>
    </form>
  );
}
