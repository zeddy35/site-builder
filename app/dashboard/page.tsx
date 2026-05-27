import Link from "next/link";
import { FileText, Clock, ArrowRight, LayoutGrid, Database } from "lucide-react";
import { connectDB } from "@/lib/mongodb";
import PageModel from "@/lib/models/Page";

const PAGES = [
  { pageId: "home", label: "Anasayfa", href: "/" },
  { pageId: "about", label: "Hakkımızda", href: "/about" },
  { pageId: "services", label: "Hizmetler", href: "/services" },
  { pageId: "contact", label: "İletişim", href: "/contact" },
];

function timeAgo(date: Date): string {
  const diff = Date.now() - new Date(date).getTime();
  const minutes = Math.floor(diff / 60_000);
  if (minutes < 1) return "az önce";
  if (minutes < 60) return `${minutes} dk önce`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} sa önce`;
  const days = Math.floor(hours / 24);
  return `${days} gün önce`;
}

interface PageRow {
  pageId: string;
  title?: string;
  updatedAt?: Date;
  sections?: unknown[];
}

export default async function DashboardHome() {
  let rows: PageRow[] = [];
  try {
    await connectDB();
    rows = (await PageModel.find(
      { pageId: { $in: PAGES.map((p) => p.pageId) } },
      { pageId: 1, title: 1, updatedAt: 1, "sections._id": 0, "sections.id": 1 }
    ).lean()) as PageRow[];
  } catch {
    // DB unavailable at build time — render with empty data
  }

  const byId = Object.fromEntries(rows.map((r) => [r.pageId, r]));

  // Analytics
  const totalSections = rows.reduce((sum, r) => sum + (r.sections?.length ?? 0), 0);
  const allDates = rows.map((r) => r.updatedAt ? new Date(r.updatedAt).getTime() : 0).filter(Boolean);
  const lastEdit = allDates.length ? new Date(Math.max(...allDates)) : null;

  return (
    <div>
      {/* ── Analytics strip ─────────────────────────────────────────────── */}
      <div className="flex flex-wrap items-center gap-px mb-8 bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm divide-x divide-slate-100">
        <div className="flex-1 min-w-[120px] px-5 py-4">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
            <LayoutGrid size={11} /> Toplam bölüm
          </p>
          <p className="text-2xl font-bold text-slate-900">{totalSections}</p>
        </div>
        <div className="flex-1 min-w-[120px] px-5 py-4">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
            <Clock size={11} /> Son düzenleme
          </p>
          <p className="text-2xl font-bold text-slate-900">
            {lastEdit ? timeAgo(lastEdit) : "—"}
          </p>
        </div>
        <div className="flex-1 min-w-[120px] px-5 py-4">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
            <Database size={11} /> R2 depolama
          </p>
          <p className="text-2xl font-bold text-slate-900">—</p>
        </div>
      </div>

      {/* ── Header ──────────────────────────────────────────────────────── */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Sayfalar</h1>
        <p className="text-sm text-slate-500 mt-1">
          4 genel sayfanın içeriğini yönetin.
        </p>
      </div>

      {/* ── Page cards ──────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {PAGES.map(({ pageId, label, href }) => {
          const page = byId[pageId];
          const sectionCount = page?.sections?.length ?? 0;

          return (
            <div
              key={pageId}
              className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col gap-5 shadow-sm hover:shadow-md transition-shadow"
            >
              {/* Header */}
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="font-semibold text-slate-900 text-base">
                    {page?.title ?? label}
                  </h2>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-slate-400 hover:text-indigo-600 transition-colors mt-0.5 block"
                  >
                    {href === "/" ? "/ (anasayfa)" : href}
                  </a>
                </div>

                <span className="flex items-center gap-1.5 text-xs bg-slate-100 text-slate-600 px-2.5 py-1 rounded-full font-medium">
                  <FileText size={11} />
                  {sectionCount} {sectionCount === 1 ? "bölüm" : "bölüm"}
                </span>
              </div>

              {/* Updated */}
              {page?.updatedAt && (
                <p className="flex items-center gap-1.5 text-xs text-slate-400">
                  <Clock size={11} />
                  Güncellendi: {timeAgo(page.updatedAt!)}
                </p>
              )}

              {/* CTA */}
              <Link
                href={`/dashboard/${pageId}`}
                className="mt-auto flex items-center justify-center gap-2 w-full py-2.5 bg-slate-900 hover:bg-slate-700 text-white text-sm font-semibold rounded-xl transition-colors"
              >
                Sayfayı düzenle
                <ArrowRight size={14} />
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
