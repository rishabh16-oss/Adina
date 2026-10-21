import Link from "next/link";
import { ArrowRight, MapPin, Zap, TrendingUp } from "lucide-react";
import { SafeImage } from "@/components/ui/SafeImage";

interface Project {
  slug: string;
  title: string;
  location: string;
  type: string;
  capacityKw: number;
  summary: string;
  coverImage: string;
}

export function ProjectShowcase({ projects }: { projects: Project[] }) {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-900 border border-amber-200">
              Proven Track Record
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Featured Solar Installations Across Ghaziabad & NCR
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Explore our landmark residential rooftop, commercial factory, and
              agricultural solar pump commissions in Ghaziabad, Noida, and Western UP.
            </p>
          </div>

          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm font-bold text-amber-600 hover:text-amber-700 transition-colors"
          >
            <span>View All Projects</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.slug}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200/90 shadow-sm hover:shadow-xl transition-all group flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
                  <SafeImage
                    src={project.coverImage}
                    alt={project.title}
                    fallbackSrc="/images/solar-fallback.jpg"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    wrapperClassName="w-full h-full"
                  />
                  <div className="absolute top-4 left-4 bg-slate-950/80 backdrop-blur-md text-amber-400 text-xs font-black px-3 py-1.5 rounded-xl border border-slate-700 flex items-center gap-1.5 shadow-md">
                    <Zap className="w-3.5 h-3.5 fill-current" />
                    <span>{project.capacityKw} kW</span>
                  </div>
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md text-slate-900 text-[11px] font-bold px-2.5 py-1 rounded-lg">
                    {project.type}
                  </div>
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-1.5 text-xs text-slate-500">
                    <MapPin className="w-3.5 h-3.5 text-amber-500" />
                    <span>{project.location}</span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-amber-600 transition-colors line-clamp-2">
                    {project.title}
                  </h3>

                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                    {project.summary}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 border-t border-slate-100 flex items-center justify-between mt-4">
                <Link
                  href={`/projects/${project.slug}`}
                  className="text-xs font-bold text-amber-600 hover:text-amber-700 flex items-center gap-1"
                >
                  <span>Read Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <span className="text-[11px] text-emerald-700 font-semibold flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  <span>High Yield</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
