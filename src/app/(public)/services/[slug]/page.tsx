import { notFound } from "next/navigation";
import { getServiceBySlug, getServices } from "@/services/content.service";
import { constructMetadata } from "@/lib/seo";
import Link from "next/link";
import {
  Sun,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Phone,
  MessageCircle,
  HelpCircle,
} from "lucide-react";
import { FaqAccordion } from "@/components/sections/FaqAccordion";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);

  if (!service) return {};

  return constructMetadata({
    title: service.seoTitle || `${service.title} | Adina Solar Ghaziabad`,
    description: service.seoDescription || service.summary,
    path: `/services/${slug}`,
  });
}

export async function generateStaticParams() {
  const services = await getServices();
  return services.map((s) => ({ slug: s.slug }));
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return (
    <div className="py-12 sm:py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Breadcrumb */}
        <div className="text-xs text-slate-500 flex items-center gap-2">
          <Link href="/" className="hover:text-amber-600">
            Home
          </Link>
          <span>/</span>
          <Link href="/services" className="hover:text-amber-600">
            Services
          </Link>
          <span>/</span>
          <span className="text-slate-900 font-semibold">{service.title}</span>
        </div>

        {/* Header */}
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-900 border border-amber-200">
            <Sun className="w-3.5 h-3.5 text-amber-600" />
            <span>Turnkey Solar Solution</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
            {service.title}
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-3xl">
            {service.summary}
          </p>
        </div>

        {/* Content Box */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-sm space-y-8">
          <div
            className="prose prose-slate max-w-none text-slate-700 leading-relaxed space-y-4"
            dangerouslySetInnerHTML={{ __html: service.content }}
          />

          {/* Quick CTA Box */}
          <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl border border-slate-800">
            <div className="space-y-1 text-center md:text-left">
              <div className="text-xs font-bold uppercase tracking-wider text-amber-400">
                Ready to get started?
              </div>
              <h3 className="text-xl font-bold">
                Get a customized feasibility report for your location
              </h3>
              <p className="text-xs text-slate-400">
                Our solar engineers will calculate your exact generation, subsidy, and ROI.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/get-quote"
                className="solar-gradient text-white font-bold py-3 px-6 rounded-xl text-sm shadow-md hover:brightness-105 active:scale-95 transition-all flex items-center gap-2"
              >
                <span>Request Free Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="https://wa.me/919826012345"
                target="_blank"
                rel="noreferrer"
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-5 rounded-xl text-sm transition-colors flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Service FAQs if any */}
        {service.faqs && service.faqs.length > 0 && (
          <div className="space-y-6 pt-6">
            <h2 className="text-2xl font-bold text-slate-900">
              Frequently Asked Questions
            </h2>
            <FaqAccordion faqs={service.faqs} />
          </div>
        )}
      </div>
    </div>
  );
}
