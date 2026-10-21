import { getSiteSettings } from "@/services/content.service";
import { SettingsEditor } from "@/components/admin/SettingsEditor";

export default async function AdminSettingsPage() {
  const settings = await getSiteSettings();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
          Website Settings
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Configure business NAP (Name, Address, Phone), WhatsApp desk, and announcement banner.
        </p>
      </div>

      <SettingsEditor initialSettings={settings} />
    </div>
  );
}
