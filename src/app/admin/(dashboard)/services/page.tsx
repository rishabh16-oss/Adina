import { getServices } from "@/services/content.service";
import { ServiceManager } from "@/components/admin/ServiceManager";

export default async function AdminServicesPage() {
  const services = await getServices(false);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
          Services Management
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Add new solar service offerings, manage descriptions, and delete deprecated services.
        </p>
      </div>

      <ServiceManager initialServices={services} />
    </div>
  );
}
