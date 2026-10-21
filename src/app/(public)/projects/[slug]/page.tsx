import { notFound } from "next/navigation";
import { getProjectBySlug, getProjects } from "@/services/content.service";
import { constructMetadata } from "@/lib/seo";
import Link from "next/link";
import {
  Zap,
  MapPin,
  Calendar,
  Building,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";
import { SafeImage } from "@/components/ui/SafeImage";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) return {};

  return constructMetadata({
    title: project.seoTitle || `${project.title} | Adina Solar Case Study`,
    description: project.seoDescription || project.summary,
    image: project.coverImage,
    path: `/projects/${slug}`,
  });
}

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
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
          <Link href="/projects" className="hover:text-amber-600">
            Projects
          </Link>
          <span>/</span>
          <span className="text-slate-900 font-semibold">{project.title}</span>
        </div>

        {/* Title & Location Header */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="bg-amber-100 text-amber-800 text-xs font-bold px-3 py-1 rounded-full border border-amber-200">
              {project.type} Solar Project
            </span>
            <div className="flex items-center gap-1.5 text-xs text-slate-500">
              <MapPin className="w-3.5 h-3.5 text-amber-500" />
              <span>{project.location}</span>
            </div>
          </div>

          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            {project.title}
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-3xl">
            {project.summary}
          </p>
        </div>

        {/* Hero Image */}
        <div className="rounded-3xl overflow-hidden shadow-2xl aspect-[16/9] bg-slate-900 relative">
          <SafeImage
            src={project.coverImage}
            alt={project.title}
            fallbackSrc="/images/solar-fallback.jpg"
            className="w-full h-full object-cover"
            wrapperClassName="w-full h-full"
            priority={true}
          />
          <div className="absolute top-6 left-6 bg-slate-950/85 backdrop-blur-md text-amber-400 font-black px-4 py-2 rounded-2xl border border-slate-700 flex items-center gap-2 shadow-lg">
            <Zap className="w-5 h-5 fill-current" />
            <span className="text-lg">{project.capacityKw} kW System</span>
          </div>
        </div>

        {/* Case Study Content & Specifications Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-sm space-y-6">
            <h2 className="text-2xl font-bold text-slate-900">
              Project Execution & Engineering Details
            </h2>
            <div
              className="prose prose-slate max-w-none text-slate-700 leading-relaxed space-y-4"
              dangerouslySetInnerHTML={{ __html: project.content }}
            />
          </div>

          {/* Key Facts Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-slate-900 text-white rounded-3xl p-6 shadow-xl space-y-4 border border-slate-800">
              <h3 className="font-bold text-base text-amber-400">
                Installation Highlights
              </h3>
              <div className="space-y-3 text-xs sm:text-sm">
                <div className="flex justify-between border-b border-slate-800 pb-2">
                  <span className="text-slate-400">Capacity:</span>
                  <span className="font-bold text-white">{project.capacityKw} kW</span>
                </div>
                <div className="flex justify-between border-b border-slate-800 pb-2">
                  <span className="text-slate-400">Location:</span>
                  <span className="font-bold text-white">{project.location}</span>
                </div>
                <div className="flex justify-between border-b border-slate-800 pb-2">
                  <span className="text-slate-400">Application:</span>
                  <span className="font-bold text-white">{project.type}</span>
                </div>
                <div className="flex justify-between border-b border-slate-800 pb-2">
                  <span className="text-slate-400">Grid Tie:</span>
                  <span className="font-bold text-emerald-400">Bi-directional Net Meter</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Warranty:</span>
                  <span className="font-bold text-white">25-Year Performance</span>
                </div>
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-3xl p-6 space-y-3">
              <h4 className="font-bold text-slate-900 text-sm">
                Want a similar installation?
              </h4>
              <p className="text-xs text-slate-600">
                Get a customized simulation report for your roof or commercial property.
              </p>
              <Link
                href="/get-quote"
                className="w-full solar-gradient text-white font-bold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-md hover:brightness-105 active:scale-95 transition-all"
              >
                <span>Request Custom Quote</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
