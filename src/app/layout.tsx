import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Adina Solar Solutions | Rooftop Solar Installation Ghaziabad UP",
  description:
    "Leading solar EPC contractor in Ghaziabad & Uttar Pradesh (NCR). Turnkey on-grid rooftop solar, PM Surya Ghar subsidy assistance (up to ₹78,000), and commercial solar plants.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth" data-scroll-behavior="smooth">
      <body className="min-h-full flex flex-col font-sans bg-slate-50 text-slate-900">
        {children}
      </body>
    </html>
  );
}
