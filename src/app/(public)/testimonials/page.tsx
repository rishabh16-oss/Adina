import { getTestimonials } from "@/services/content.service";
import { constructMetadata } from "@/lib/seo";
import { Star, Quote, MapPin, CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Avatar } from "@/components/ui/Avatar";

export const metadata = constructMetadata({
  title: "Client Testimonials & Reviews | Adina Solar Ghaziabad UP",
  description:
    "Read real reviews from homeowners and business owners across Ghaziabad & NCR who installed rooftop solar with Adina Solar Solutions.",
  path: "/testimonials",
});

export default async function TestimonialsPage() {
  const testimonials = await getTestimonials();

  return (
    <div className="py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-900 border border-amber-200">
            <Star className="w-3.5 h-3.5 text-amber-600 fill-current" />
            <span>Customer Experiences</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Trusted by 500+ Solar Powered Families &amp; Industries in NCR
          </h1>
          <p className="text-base sm:text-lg text-slate-600">
            Discover why property owners across Ghaziabad, Noida, Greater Noida, and Western UP recommend
            Adina Solar Solutions for engineering quality and prompt subsidy delivery.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-8 border border-slate-200/90 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex text-amber-500 gap-1">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <Quote className="w-8 h-8 text-slate-200" />
                </div>

                <p className="text-sm text-slate-700 leading-relaxed italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>

              <div className="flex items-center gap-3 pt-6 border-t border-slate-100 mt-6">
                <Avatar
                  src={t.photoUrl}
                  name={t.name}
                  className="w-12 h-12 rounded-full object-cover border border-amber-400"
                  fallbackClassName="w-12 h-12 rounded-full bg-amber-500 text-slate-950 font-bold flex items-center justify-center text-base shrink-0"
                />
                <div>
                  <h3 className="font-bold text-slate-900 text-base">{t.name}</h3>
                  {t.location && (
                    <div className="flex items-center gap-1 text-xs text-slate-500">
                      <MapPin className="w-3 h-3 text-amber-500" />
                      <span>{t.location}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-amber-50 rounded-3xl p-8 sm:p-10 border border-amber-200 text-center space-y-4 max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-slate-900">
            Join the Solar Revolution in Central India
          </h2>
          <p className="text-sm text-slate-600 max-w-lg mx-auto">
            Book a complimentary site survey and see how much your property can save.
          </p>
          <Link
            href="/get-quote"
            className="inline-flex items-center gap-2 solar-gradient text-white font-bold py-3.5 px-8 rounded-xl text-sm shadow-md hover:brightness-105 active:scale-95 transition-all"
          >
            <span>Request Free Site Survey</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
