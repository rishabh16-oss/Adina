import { Star, Quote, MapPin } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";

interface Testimonial {
  name: string;
  location: string | null;
  rating: number;
  quote: string;
  photoUrl: string | null;
}

export function TestimonialsSection({ testimonials }: { testimonials: Testimonial[] }) {
  return (
    <section className="py-20 bg-slate-900 text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-500/20 text-amber-400 border border-amber-500/30">
            Real Reviews · Real Savings
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Trusted by Homeowners and Industrial Leaders
          </h2>
          <p className="text-sm sm:text-base text-slate-400">
            See how going solar with Adina Solar slashed monthly power overheads
            and empowered properties across Central India.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="bg-slate-800/80 backdrop-blur-md border border-slate-700/80 rounded-3xl p-6 flex flex-col justify-between hover:border-amber-400/50 transition-all hover:-translate-y-1 group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex text-amber-400 gap-0.5">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-slate-600 group-hover:text-amber-400 transition-colors" />
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-slate-700/60 mt-4">
                <Avatar src={t.photoUrl} name={t.name} />
                <div>
                  <h4 className="text-sm font-bold text-white">{t.name}</h4>
                  {t.location && (
                    <div className="flex items-center gap-1 text-[11px] text-slate-400">
                      <MapPin className="w-3 h-3 text-amber-400" />
                      <span>{t.location}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
