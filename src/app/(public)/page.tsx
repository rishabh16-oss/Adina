import { getProjects, getTestimonials, getFaqs } from "@/services/content.service";
import { constructMetadata } from "@/lib/seo";
import { HeroSection } from "@/components/sections/HeroSection";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { SolarCalculator } from "@/components/forms/SolarCalculator";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { SubsidySection } from "@/components/sections/SubsidySection";
import { ProjectShowcase } from "@/components/sections/ProjectShowcase";
import { TestimonialsSection } from "@/components/sections/TestimonialsSlider";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { FaqJsonLd } from "@/components/seo/JsonLd";
import Link from "next/link";
import { HelpCircle, ArrowRight } from "lucide-react";

export const metadata = constructMetadata({
  title: "Solar Installation in Ghaziabad & UP | PM Surya Ghar Subsidy",
  description:
    "Adina Solar Solutions is Ghaziabad and Western UP's premier solar EPC. On-grid rooftop solar plants, commercial solar solutions, and PM Surya Ghar subsidies up to ₹78,000.",
  path: "/",
});

export default async function HomePage() {
  const [projects, testimonials, faqs] = await Promise.all([
    getProjects({ featuredOnly: true, limit: 3 }),
    getTestimonials(),
    getFaqs(),
  ]);

  return (
    <>
      <FaqJsonLd faqs={faqs} />

      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Core Services Grid */}
      <ServicesGrid />

      {/* 3. Interactive Solar Savings Calculator */}
      <section className="py-20 bg-slate-100/70 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-900 border border-amber-200">
              Interactive ROI Tool
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Calculate Your Electricity Savings in Seconds
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Tailored specifically for Uttar Pradesh DISCOM tariffs (PVVNL &amp; UPPCL)
              and PM Surya Ghar direct bank subsidies.
            </p>
          </div>

          <SolarCalculator initialBill={4500} initialRoof={500} />
        </div>
      </section>

      {/* 4. The Adina Advantage */}
      <WhyChooseUs />

      {/* 5. PM Surya Ghar Subsidy Breakdown */}
      <SubsidySection />

      {/* 6. Featured Case Studies */}
      <ProjectShowcase projects={projects} />

      {/* 7. Customer Reviews */}
      <TestimonialsSection testimonials={testimonials} />

      {/* 8. FAQs Section */}
      <section className="py-20 bg-slate-50 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-900 border border-amber-200">
              Clear Answers
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-slate-600">
              Everything you need to know about rooftop solar, net metering, subsidies, and warranties in MP.
            </p>
          </div>

          <FaqAccordion faqs={faqs.slice(0, 5)} />

          <div className="text-center mt-10">
            <Link
              href="/faq"
              className="inline-flex items-center gap-2 text-sm font-bold text-amber-600 hover:text-amber-700"
            >
              <span>View all questions & answers</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 9. Final Lead CTA */}
      <CtaBanner />
    </>
  );
}
