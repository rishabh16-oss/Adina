"use client";

import { useState } from "react";
import { submitContactForm } from "@/actions/lead.actions";
import { CheckCircle2, Send, AlertCircle } from "lucide-react";

export function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    city: "Ghaziabad",
    customerType: "RESIDENTIAL" as const,
    message: "",
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await submitContactForm(formData);
    setLoading(false);

    if (res.success) {
      setSuccess(true);
    } else {
      setError(res.error || "Failed to send message. Please try calling us.");
    }
  }

  if (success) {
    return (
      <div className="bg-emerald-50 border border-emerald-200 rounded-3xl p-8 text-center space-y-3">
        <div className="w-12 h-12 bg-emerald-600 text-white rounded-full flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-7 h-7" />
        </div>
        <h3 className="text-xl font-bold text-slate-900">
          Message Sent Successfully!
        </h3>
        <p className="text-sm text-slate-600 max-w-md mx-auto">
          Thank you for reaching out to Adina Solar Solutions. Our technical advisor
          will contact you within 2 working hours.
        </p>
        <button
          onClick={() => {
            setSuccess(false);
            setFormData({
              name: "",
              phone: "",
              email: "",
              city: "Ghaziabad",
              customerType: "RESIDENTIAL",
              message: "",
            });
          }}
          className="text-xs font-semibold text-emerald-700 underline pt-2"
        >
          Send another inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-100 space-y-5"
    >
      <div>
        <h3 className="text-xl font-bold text-slate-900">Send Us an Inquiry</h3>
        <p className="text-xs text-slate-500 mt-1">
          Have questions about solar installation, subsidy, or net metering? We&apos;ll help!
        </p>
      </div>

      {error && (
        <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Full Name *
          </label>
          <input
            type="text"
            required
            placeholder="e.g. Ramesh Patel"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Mobile Number *
          </label>
          <input
            type="tel"
            required
            placeholder="e.g. 98260 12345"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Email Address
          </label>
          <input
            type="email"
            placeholder="e.g. ramesh@example.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            City / Area in Ghaziabad & NCR
          </label>
          <input
            type="text"
            placeholder="e.g. Indirapuram, Raj Nagar, Noida..."
            value={formData.city}
            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1.5">
          Installation Type
        </label>
        <select
          value={formData.customerType}
          onChange={(e) =>
            setFormData({
              ...formData,
              customerType: e.target.value as any,
            })
          }
          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white"
        >
          <option value="RESIDENTIAL">Residential Rooftop (Home / Villa)</option>
          <option value="COMMERCIAL">Commercial / Office / Hospital</option>
          <option value="INDUSTRIAL">Industrial Factory / Warehouse</option>
          <option value="AGRICULTURAL">Agricultural Solar Pump (PM KUSUM)</option>
        </select>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1.5">
          Your Message / Requirements *
        </label>
        <textarea
          required
          rows={3}
          placeholder="Tell us about your current electricity bill, roof space, or any questions..."
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500 resize-none"
        ></textarea>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full solar-gradient text-white font-bold py-3 px-6 rounded-xl shadow-lg hover:brightness-110 active:scale-[0.99] transition-all flex items-center justify-center gap-2 text-sm disabled:opacity-50"
      >
        {loading ? (
          <span>Sending...</span>
        ) : (
          <>
            <Send className="w-4 h-4" />
            <span>Submit Message</span>
          </>
        )}
      </button>

      <p className="text-[11px] text-slate-400 text-center">
        🔒 We respect your privacy. Your details are safe and never shared with 3rd parties.
      </p>
    </form>
  );
}
