"use client";

import { useState } from "react";
import { createFaqAction, deleteFaqAction } from "@/actions/content.actions";
import { Plus, Trash2, HelpCircle } from "lucide-react";

interface Faq {
  id: string;
  question: string;
  answer: string;
  order: number;
}

export function FaqManager({ initialFaqs }: { initialFaqs: Faq[] }) {
  const [faqs, setFaqs] = useState<Faq[]>(initialFaqs);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!question || !answer) return;

    setLoading(true);
    const res = await createFaqAction(question, answer, faqs.length + 1);
    setLoading(false);

    if (res.success) {
      setFaqs([
        ...faqs,
        {
          id: `temp-${Date.now()}`,
          question,
          answer,
          order: faqs.length + 1,
        },
      ]);
      setQuestion("");
      setAnswer("");
    }
  }

  async function handleDelete(id: string) {
    setFaqs(faqs.filter((f) => f.id !== id));
    await deleteFaqAction(id);
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Existing FAQs */}
      <div className="lg:col-span-7 bg-slate-950 border border-slate-800 rounded-3xl p-6 space-y-4">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-amber-400" />
          <span>Active Website FAQs ({faqs.length})</span>
        </h2>

        <div className="space-y-3">
          {faqs.map((f, idx) => (
            <div
              key={f.id}
              className="bg-slate-900 p-4 rounded-2xl border border-slate-800 flex items-start justify-between gap-4"
            >
              <div className="space-y-1 text-xs">
                <div className="font-bold text-white text-sm">
                  {idx + 1}. {f.question}
                </div>
                <p className="text-slate-400 leading-relaxed">{f.answer}</p>
              </div>

              <button
                onClick={() => handleDelete(f.id)}
                className="text-slate-500 hover:text-red-400 p-1.5 transition-colors shrink-0"
                title="Delete FAQ"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Add New FAQ Form */}
      <div className="lg:col-span-5 bg-slate-950 border border-slate-800 rounded-3xl p-6 space-y-4">
        <h3 className="text-lg font-bold text-white flex items-center gap-1.5">
          <Plus className="w-4 h-4 text-amber-400" />
          <span>Add New FAQ</span>
        </h3>

        <form onSubmit={handleAdd} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Question
            </label>
            <input
              type="text"
              required
              placeholder="e.g. How does net metering work in Ghaziabad?"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Answer
            </label>
            <textarea
              required
              rows={4}
              placeholder="Provide clear technical answer..."
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500 resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full solar-gradient text-white font-bold py-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-md hover:brightness-105 active:scale-95 transition-all disabled:opacity-50"
          >
            <Plus className="w-4 h-4" />
            <span>{loading ? "Adding..." : "Add FAQ to Website"}</span>
          </button>
        </form>
      </div>
    </div>
  );
}
