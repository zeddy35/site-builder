"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { LayoutDashboard, FileText, LogOut } from "lucide-react";

const PAGES = [
  { label: "Anasayfa", pageId: "home" },
  { label: "Hakkımızda", pageId: "about" },
  { label: "Hizmetler", pageId: "services" },
  { label: "İletişim", pageId: "contact" },
];

interface SidebarProps {
  username: string;
}

export default function Sidebar({ username }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="w-56 shrink-0 bg-slate-900 flex flex-col min-h-screen border-r border-slate-800">
      {/* Brand */}
      <Link
        href="/dashboard"
        className="flex items-center gap-2.5 px-5 py-5 border-b border-slate-800 hover:bg-slate-800/40 transition-colors"
      >
        <LayoutDashboard size={16} className="text-slate-400" />
        <span className="font-semibold text-white text-sm tracking-tight">
          Site Oluşturucu
        </span>
      </Link>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4">
        <p className="px-2.5 mb-2 text-[10px] font-semibold text-slate-500 uppercase tracking-widest">
          Sayfalar
        </p>
        <ul className="space-y-0.5">
          {PAGES.map(({ label, pageId }) => {
            const href = `/dashboard/${pageId}`;
            const isActive =
              pathname === href || pathname.startsWith(`${href}/`);
            return (
              <li key={pageId}>
                <Link
                  href={href}
                  className={`flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm transition-colors ${
                    isActive
                      ? "bg-slate-800 text-white font-medium"
                      : "text-slate-400 hover:text-slate-100 hover:bg-slate-800/50"
                  }`}
                >
                  <FileText size={14} className="shrink-0" />
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className="px-3 pb-4 pt-3 border-t border-slate-800">
        <p className="px-2.5 py-1 text-xs text-slate-500 truncate font-medium">
          {username}
        </p>
        <button
          onClick={() => signOut({ callbackUrl: "/dashboard/login" })}
          className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm text-slate-400 hover:text-slate-100 hover:bg-slate-800/50 transition-colors mt-0.5"
        >
          <LogOut size={14} className="shrink-0" />
          Çıkış Yap
        </button>
      </div>
    </aside>
  );
}
