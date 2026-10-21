import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { logoutAction } from "@/actions/auth.actions";
import {
  Sun,
  LayoutDashboard,
  Users,
  Wrench,
  FolderGit2,
  BookOpen,
  HelpCircle,
  MessageSquare,
  Settings,
  ExternalLink,
  LogOut,
  ShieldAlert,
} from "lucide-react";

export default async function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();

  if (!session) {
    redirect("/admin/login");
  }

  const navItems = [
    { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
    { label: "Leads & CRM", href: "/admin/leads", icon: Users },
    { label: "Services", href: "/admin/services", icon: Wrench },
    { label: "Projects", href: "/admin/projects", icon: FolderGit2 },
    { label: "Blog Posts", href: "/admin/blog", icon: BookOpen },
    { label: "FAQs", href: "/admin/faqs", icon: HelpCircle },
    { label: "Testimonials", href: "/admin/testimonials", icon: MessageSquare },
    ...(session.role === "SUPER_ADMIN"
      ? [{ label: "Staff & Users", href: "/admin/users", icon: Users }]
      : []),
    { label: "Site Settings", href: "/admin/settings", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-slate-950 border-r border-slate-800 p-6 flex flex-col justify-between shrink-0">
        <div className="space-y-6">
          {/* Logo */}
          <Link href="/admin" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl solar-gradient flex items-center justify-center text-white shadow-md">
              <Sun className="w-5 h-5 stroke-[2.2]" />
            </div>
            <div>
              <div className="font-bold text-white text-base tracking-tight leading-none">
                ADINA SOLAR
              </div>
              <div className="text-[10px] font-semibold text-amber-500 uppercase tracking-wider mt-1">
                Admin Control
              </div>
            </div>
          </Link>

          {/* Nav Links */}
          <nav className="space-y-1 pt-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs sm:text-sm font-medium text-slate-400 hover:text-white hover:bg-slate-900 transition-colors"
                >
                  <Icon className="w-4 h-4 text-slate-400" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Footer / User Info */}
        <div className="pt-6 border-t border-slate-800 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-amber-500 text-slate-950 font-bold flex items-center justify-center text-xs">
              {session.name[0]}
            </div>
            <div className="overflow-hidden">
              <div className="text-xs font-bold text-white truncate">
                {session.name}
              </div>
              <div className="text-[10px] text-amber-400 font-medium">
                {session.role}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs pt-2">
            <Link
              href="/"
              target="_blank"
              className="text-slate-400 hover:text-amber-400 flex items-center gap-1 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Live Site</span>
            </Link>

            <form action={logoutAction}>
              <button
                type="submit"
                className="text-red-400 hover:text-red-300 flex items-center gap-1 transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Log out</span>
              </button>
            </form>
          </div>
        </div>
      </aside>

      {/* Main Panel Content */}
      <div className="flex-1 flex flex-col min-h-screen overflow-x-hidden">
        {/* Top Header */}
        <header className="h-16 bg-slate-950/80 backdrop-blur-md border-b border-slate-800 px-6 sm:px-8 flex items-center justify-between">
          <div className="text-xs text-slate-400">
            Adina Solar Operations · Ghaziabad & NCR Dispatch
          </div>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs px-2.5 py-1 rounded-full">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>System Online</span>
            </span>
          </div>
        </header>

        {/* Dynamic page content */}
        <main className="flex-1 p-6 sm:p-8 bg-slate-900/60 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
