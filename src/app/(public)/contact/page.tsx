import { constructMetadata, siteConfig } from "@/lib/seo";
import { ContactForm } from "@/components/forms/ContactForm";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  ShieldCheck,
  Building2,
} from "lucide-react";

export const metadata = constructMetadata({
  title: "Contact Adina Solar | Ghaziabad Head Office & Solar Consultation",
  description:
    "Contact Adina Solar Solutions in Ghaziabad, UP. Visit our office at Plot 42, RDC Raj Nagar or call +91 98260 12345 for solar site surveys and subsidy assistance.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-900 border border-amber-200">
            <Building2 className="w-3.5 h-3.5 text-amber-600" />
            <span>Get In Touch</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Connect With Our Solar Engineers
          </h1>
          <p className="text-base sm:text-lg text-slate-600">
            Visit our RDC Raj Nagar engineering office in Ghaziabad or contact our technical
            desk for on-site feasibility surveys, quotation inquiries, and subsidy support.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Contact Details Column */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-slate-900 text-white rounded-3xl p-8 shadow-xl space-y-6 border border-slate-800">
              <h2 className="text-2xl font-bold text-white">
                Ghaziabad Head Office
              </h2>
              <div className="space-y-4 text-sm text-slate-300">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center shrink-0 border border-amber-500/20">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-semibold text-white">Address:</div>
                    <div className="text-slate-400 mt-0.5 leading-relaxed">
                      {siteConfig.address.street}, {siteConfig.address.city}, {siteConfig.address.state} - {siteConfig.address.postalCode}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center shrink-0 border border-amber-500/20">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-semibold text-white">Direct Calling Desk:</div>
                    <a
                      href={`tel:${siteConfig.phone}`}
                      className="text-amber-400 hover:underline font-bold mt-0.5 block"
                    >
                      {siteConfig.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center shrink-0 border border-amber-500/20">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-semibold text-white">Email Address:</div>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="text-slate-300 hover:text-white mt-0.5 block"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center shrink-0 border border-amber-500/20">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-semibold text-white">Working Hours:</div>
                    <div className="text-slate-400 mt-0.5">
                      Monday - Saturday: 9:30 AM to 7:30 PM (Sunday by Appointment)
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row gap-3">
                <a
                  href={`https://wa.me/919826012345?text=Hello%20Adina%20Solar`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat on WhatsApp</span>
                </a>
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="w-full solar-gradient text-white font-bold py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-2 transition-transform active:scale-95"
                >
                  <Phone className="w-4 h-4" />
                  <span>Instant Call</span>
                </a>
              </div>
            </div>

            {/* Google Map Mock/Embed Card */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-800 uppercase tracking-wider">
                <MapPin className="w-4 h-4 text-amber-500" />
                <span>Ghaziabad Office Location</span>
              </div>
              <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 flex items-center justify-center relative">
                <iframe
                  title="Adina Solar Ghaziabad Office Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d112000!2d77.40!3d28.67!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cf1b700000001%3A0x6b2e1b1b1b1b1b1b!2sRDC%2C%20Raj%20Nagar%2C%20Ghaziabad%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  className="w-full h-full border-0"
                  loading="lazy"
                ></iframe>
              </div>
              <p className="text-[11px] text-slate-500">
                Centrally situated in RDC Raj Nagar, Ghaziabad, with direct access from Delhi-Meerut Expressway.
              </p>
            </div>
          </div>

          {/* Contact Form Column */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
