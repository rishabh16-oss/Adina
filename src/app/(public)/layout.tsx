import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingCTA } from "@/components/layout/FloatingCTA";
import { LocalBusinessJsonLd } from "@/components/seo/JsonLd";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 selection:bg-amber-500 selection:text-white">
      <LocalBusinessJsonLd />
      <Navbar />
      <main className="flex-1">{children}</main>
      <FloatingCTA />
      <Footer />
    </div>
  );
}
