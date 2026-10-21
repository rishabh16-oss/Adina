"use client";

import { Phone, MessageCircle, ArrowUp } from "lucide-react";
import { useState, useEffect } from "react";

export function FloatingCTA() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const checkScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", checkScroll);
    return () => window.removeEventListener("scroll", checkScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const whatsappMessage = encodeURIComponent(
    "Hello Adina Solar, I would like to enquire about rooftop solar installation in Ghaziabad."
  );

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 pointer-events-none">
      {/* Scroll to Top */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="pointer-events-auto p-2.5 rounded-full bg-slate-900/80 text-white hover:bg-slate-900 shadow-md backdrop-blur-md transition-all hover:scale-110"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      {/* Floating Call Button */}
      <a
        href="tel:+919826012345"
        className="pointer-events-auto flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-4 py-3 rounded-full shadow-lg solar-glow transition-all hover:scale-105 active:scale-95 group"
        aria-label="Call Adina Solar"
      >
        <Phone className="w-5 h-5 text-slate-950 fill-current" />
        <span className="hidden sm:inline text-xs uppercase tracking-wide">
          Call Now
        </span>
      </a>

      {/* Floating WhatsApp Button */}
      <a
        href={`https://wa.me/919826012345?text=${whatsappMessage}`}
        target="_blank"
        rel="noopener noreferrer"
        className="pointer-events-auto flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-bold px-4 py-3 rounded-full shadow-lg eco-glow transition-all hover:scale-105 active:scale-95 group"
        aria-label="Chat on WhatsApp with Adina Solar"
      >
        <MessageCircle className="w-5 h-5 fill-current" />
        <span className="hidden sm:inline text-xs uppercase tracking-wide">
          WhatsApp
        </span>
      </a>
    </div>
  );
}
