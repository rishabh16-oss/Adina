import { getFaqs } from "@/services/content.service";
import { FaqManager } from "@/components/admin/FaqManager";

export default async function AdminFaqsPage() {
  const faqs = await getFaqs();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
          FAQ Management
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Manage questions that appear on the public FAQ page and structured SEO data.
        </p>
      </div>

      <FaqManager initialFaqs={faqs} />
    </div>
  );
}
