import { getTestimonials } from "@/services/content.service";
import { TestimonialManager } from "@/components/admin/TestimonialManager";

export default async function AdminTestimonialsPage() {
  const testimonials = await getTestimonials();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
          Testimonials & Reviews
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Manage client quotes and ratings displayed on the public website.
        </p>
      </div>

      <TestimonialManager initialTestimonials={testimonials} />
    </div>
  );
}
