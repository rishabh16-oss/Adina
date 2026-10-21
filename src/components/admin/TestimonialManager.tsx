"use client";

import { useState } from "react";
import { createTestimonialAction, deleteTestimonialAction } from "@/actions/content.actions";
import { Star, Plus, Trash2, MapPin } from "lucide-react";

interface Testimonial {
  id: string;
  name: string;
  location: string | null;
  rating: number;
  quote: string;
  photoUrl: string | null;
}

export function TestimonialManager({ initialTestimonials }: { initialTestimonials: Testimonial[] }) {
  const [testimonials, setTestimonials] = useState<Testimonial[]>(initialTestimonials);
  const [name, setName] = useState("");
  const [location, setLocation] = useState("Ghaziabad, UP");
  const [rating, setRating] = useState(5);
  const [quote, setQuote] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!name || !quote) return;

    setLoading(true);
    const res = await createTestimonialAction({ name, location, rating, quote });
    setLoading(false);

    if (res.success) {
      setTestimonials([
        ...testimonials,
        {
          id: `temp-${Date.now()}`,
          name,
          location,
          rating,
          quote,
          photoUrl: null,
        },
      ]);
      setName("");
      setLocation("Ghaziabad, UP");
      setQuote("");
    }
  }

  async function handleDelete(id: string) {
    setTestimonials(testimonials.filter((t) => t.id !== id));
    await deleteTestimonialAction(id);
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Existing Testimonials */}
      <div className="lg:col-span-7 bg-slate-950 border border-slate-800 rounded-3xl p-6 space-y-4">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <Star className="w-5 h-5 text-amber-400 fill-current" />
          <span>Active Testimonials ({testimonials.length})</span>
        </h2>

        <div className="space-y-3">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="bg-slate-900 p-4 rounded-2xl border border-slate-800 flex items-start justify-between gap-4"
            >
              <div className="space-y-1.5 text-xs">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-white text-sm">{t.name}</span>
                  {t.location && (
                    <span className="text-[11px] text-slate-400">({t.location})</span>
                  )}
                  <div className="flex text-amber-400 gap-0.5 ml-1">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="text-slate-300 italic">&ldquo;{t.quote}&rdquo;</p>
              </div>

              <button
                onClick={() => handleDelete(t.id)}
                className="text-slate-500 hover:text-red-400 p-1.5 transition-colors shrink-0"
                title="Delete Testimonial"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Add New Testimonial Form */}
      <div className="lg:col-span-5 bg-slate-950 border border-slate-800 rounded-3xl p-6 space-y-4">
        <h3 className="text-lg font-bold text-white flex items-center gap-1.5">
          <Plus className="w-4 h-4 text-amber-400" />
          <span>Add New Review</span>
        </h3>

        <form onSubmit={handleAdd} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Customer Name
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Rameshwar Patel"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Location in UP / NCR
            </label>
            <input
              type="text"
              placeholder="e.g. Raj Nagar, Ghaziabad"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Rating (Stars)
            </label>
            <select
              value={rating}
              onChange={(e) => setRating(Number(e.target.value))}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
            >
              <option value={5}>5 Stars (Exceptional)</option>
              <option value={4}>4 Stars (Very Good)</option>
              <option value={3}>3 Stars (Average)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Review / Feedback
            </label>
            <textarea
              required
              rows={3}
              placeholder="Quote describing the installation and power savings..."
              value={quote}
              onChange={(e) => setQuote(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500 resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full solar-gradient text-white font-bold py-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-md hover:brightness-105 active:scale-95 transition-all disabled:opacity-50"
          >
            <Plus className="w-4 h-4" />
            <span>{loading ? "Saving..." : "Publish Review"}</span>
          </button>
        </form>
      </div>
    </div>
  );
}
