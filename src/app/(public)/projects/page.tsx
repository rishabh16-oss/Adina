import { getProjects } from "@/services/content.service";
import { constructMetadata } from "@/lib/seo";
import Link from "next/link";
import { Zap, MapPin, ArrowRight, ShieldCheck } from "lucide-react";
import { SafeImage } from "@/components/ui/SafeImage";

export const metadata = constructMetadata({
  title: "Solar Projects & Portfolio | Ghaziabad & Uttar Pradesh",
  description:
    "Browse Adina Solar's portfolio of rooftop solar plants, commercial installations, and agricultural pump projects commissioned across Ghaziabad and NCR.",
  path: "/projects",
});

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <div className="py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-900 border border-amber-200">
            Real Installations · Real Results
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Our Commissioned Solar Projects
          </h1>
          <p className="text-base sm:text-lg text-slate-600">
            Explore our residential, commercial, industrial, and agricultural
            solar engineering landmarks throughout Ghaziabad, Noida, and Western Uttar Pradesh.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((p) => (
            <div
              key={p.slug}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200/90 shadow-sm hover:shadow-xl transition-all group flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
                  <SafeImage
                    src={p.coverImage}
                    alt={p.title}
                    fallbackSrc="/images/solar-fallback.jpg"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    wrapperClassName="w-full h-full"
                  />
                  <div className="absolute top-4 left-4 bg-slate-950/80 backdrop-blur-md text-amber-400 text-xs font-black px-3 py-1.5 rounded-xl border border-slate-700 flex items-center gap-1.5 shadow-md">
                    <Zap className="w-3.5 h-3.5 fill-current" />
                    <span>{p.capacityKw} kW</span>
                  </div>
                  <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md text-slate-900 text-[11px] font-bold px-2.5 py-1 rounded-lg">
                    {p.type}
                  </div>
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-1.5 text-xs text-slate-500">
                    <MapPin className="w-3.5 h-3.5 text-amber-500" />
                    <span>{p.location}</span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-amber-600 transition-colors line-clamp-2">
                    {p.title}
                  </h3>

                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                    {p.summary}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 border-t border-slate-100 flex items-center justify-between mt-4">
                <Link
                  href={`/projects/${p.slug}`}
                  className="text-xs font-bold text-amber-600 hover:text-amber-700 flex items-center gap-1"
                >
                  <span>View Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <span className="text-[11px] text-slate-400 font-medium">
                  Central India
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="bg-amber-50 rounded-3xl p-8 sm:p-10 border border-amber-200 text-center space-y-4 max-w-3xl mx-auto">
          <ShieldCheck className="w-10 h-10 text-amber-600 mx-auto" />
          <h3 className="text-2xl font-bold text-slate-900">
            Have a rooftop or land you want to evaluate?
          </h3>
          <p className="text-sm text-slate-600 max-w-xl mx-auto">
            Our solar architects will create a custom 3D shadow layout and unit
            generation forecast for your exact location.
          </p>
          <Link
            href="/get-quote"
            className="inline-flex items-center gap-2 solar-gradient text-white font-bold py-3 px-6 rounded-xl text-sm shadow-md hover:brightness-105 active:scale-95 transition-all"
          >
            <span>Book Free On-Site Feasibility</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
