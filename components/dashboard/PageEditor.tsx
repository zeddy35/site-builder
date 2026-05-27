"use client";

import { useCallback, useEffect, useState } from "react";
import { v4 as uuid } from "uuid";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
  sortableKeyboardCoordinates,
  arrayMove,
} from "@dnd-kit/sortable";
import { AlertTriangle, ExternalLink } from "lucide-react";
import type { Section, SectionContent } from "@/lib/types";
import { BLOCK_DEFAULTS } from "@/components/blocks";
import { useToast } from "@/components/ui/Toast";
import SectionCard from "./SectionCard";
import SectionEditor from "./SectionEditor";
import AddBlockPanel from "./AddBlockPanel";

// ─── Helpers ──────────────────────────────────────────────────────────────────

const PAGE_URLS: Record<string, string> = {
  home: "/",
  about: "/about",
  services: "/services",
  contact: "/contact",
};

type SaveStatus = "idle" | "saving" | "saved" | "error";

interface Props {
  pageId: string;
  pageLabel: string;
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function PageEditor({ pageId, pageLabel }: Props) {
  const toast = useToast();

  // ── Core state ────────────────────────────────────────────────────────────
  const [sections, setSections] = useState<Section[]>([]);
  const [loading, setLoading] = useState(true);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("idle");

  // ── Editor state (controlled) ─────────────────────────────────────────────
  const [editingSection, setEditingSection] = useState<Section | null>(null);
  const [editingContent, setEditingContent] = useState<SectionContent | null>(null);
  const [isDirty, setIsDirty] = useState(false);

  // ── Fetch on mount ────────────────────────────────────────────────────────
  useEffect(() => {
    setLoading(true);
    fetch(`/api/pages/${pageId}`)
      .then((r) => r.json())
      .then((data) => {
        const raw: Section[] = data.page?.sections ?? [];
        setSections([...raw].sort((a, b) => a.order - b.order));
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [pageId]);

  // ── beforeunload guard ────────────────────────────────────────────────────
  useEffect(() => {
    if (!isDirty) return;
    function onBeforeUnload(e: BeforeUnloadEvent) {
      e.preventDefault();
      e.returnValue = "";
    }
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, [isDirty]);

  // ── Persist ───────────────────────────────────────────────────────────────
  const persist = useCallback(
    async (next: Section[]) => {
      setSaveStatus("saving");
      try {
        const res = await fetch(`/api/pages/${pageId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ sections: next }),
        });
        if (!res.ok) throw new Error();
        setSaveStatus("saved");
        toast.success("Sayfa başarıyla kaydedildi.");
        setTimeout(() => setSaveStatus("idle"), 2000);
      } catch {
        setSaveStatus("error");
        toast.error("Kaydetme başarısız — lütfen tekrar deneyin.");
        setTimeout(() => setSaveStatus("idle"), 3000);
      }
    },
    [pageId, toast]
  );

  // ── Drag & drop ───────────────────────────────────────────────────────────
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIdx = sections.findIndex((s) => s.id === active.id);
    const newIdx = sections.findIndex((s) => s.id === over.id);
    const reordered = arrayMove(sections, oldIdx, newIdx).map((s, i) => ({
      ...s,
      order: i,
    }));
    setSections(reordered);
    persist(reordered);
  }

  // ── Add block ─────────────────────────────────────────────────────────────
  function handleAddBlock(type: string) {
    const newSection: Section = {
      id: uuid(),
      type,
      order: sections.length,
      content: BLOCK_DEFAULTS[type] ?? {},
    };
    const next = [...sections, newSection];
    setSections(next);
    persist(next);
    openEditor(newSection);
  }

  // ── Delete section ────────────────────────────────────────────────────────
  function handleDelete(id: string) {
    if (!confirm("Bu bölümü kaldırmak istiyor musunuz? Bu işlem geri alınamaz.")) return;
    const next = sections
      .filter((s) => s.id !== id)
      .map((s, i) => ({ ...s, order: i }));
    setSections(next);
    persist(next);
    if (editingSection?.id === id) closeEditor();
  }

  // ── Editor open / close ───────────────────────────────────────────────────
  function openEditor(section: Section) {
    setEditingSection(section);
    setEditingContent(section.content);
    setIsDirty(false);
  }

  function closeEditor() {
    setEditingSection(null);
    setEditingContent(null);
    setIsDirty(false);
  }

  function handleContentChange(content: SectionContent) {
    setEditingContent(content);
    setIsDirty(true);
  }

  // ── Save from editor ──────────────────────────────────────────────────────
  function commitSave() {
    if (!editingSection || editingContent === null) return;
    const updated: Section = { ...editingSection, content: editingContent };
    const next = sections.map((s) => (s.id === updated.id ? updated : s));
    setSections(next);
    persist(next);
    setIsDirty(false);
    closeEditor();
  }

  // ─── Render ────────────────────────────────────────────────────────────────

  const viewUrl = PAGE_URLS[pageId] ?? `/${pageId}`;

  return (
    <div className="flex gap-6 min-h-[calc(100vh-6rem)]">
      {/* ── Left panel (60%) ──────────────────────────────────────────────── */}
      <div className="flex-[3] flex flex-col min-w-0">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <h1 className="text-xl font-bold text-slate-900">{pageLabel} sayfası</h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Yeniden sıralamak için sürükle · içeriği değiştirmek için Düzenle&apos;ye tıkla
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {/* Save status badge */}
            <SaveBadge status={saveStatus} />

            {/* View page */}
            <a
              href={viewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold text-slate-600 hover:text-slate-900 border border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-all"
            >
              <ExternalLink size={14} />
              Sayfayı gör
            </a>
          </div>
        </div>

        {/* Unsaved changes banner */}
        {isDirty && (
          <div className="flex items-center gap-3 mb-4 px-4 py-3 bg-amber-50 border border-amber-200 rounded-xl">
            <AlertTriangle size={14} className="text-amber-500 shrink-0" />
            <p className="flex-1 text-sm font-medium text-amber-800">
              Kaydedilmemiş değişiklikleriniz var
            </p>
            <button
              onClick={commitSave}
              className="text-xs font-bold text-amber-800 hover:text-amber-900 bg-amber-100 hover:bg-amber-200 px-3 py-1.5 rounded-lg transition-colors"
            >
              Şimdi kaydet
            </button>
            <button
              onClick={closeEditor}
              className="text-xs font-semibold text-amber-600 hover:text-amber-800 transition-colors"
            >
              Vazgeç
            </button>
          </div>
        )}

        {/* Section list */}
        {loading ? (
          <div className="space-y-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="bg-white border border-slate-200 rounded-2xl p-4 animate-pulse"
              >
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-slate-100 rounded" />
                  <div className="w-10 h-10 bg-slate-100 rounded-xl" />
                  <div className="flex-1">
                    <div className="h-4 w-32 bg-slate-200 rounded mb-1.5" />
                    <div className="h-3 w-48 bg-slate-100 rounded" />
                  </div>
                  <div className="flex gap-2">
                    <div className="h-7 w-14 bg-slate-100 rounded-lg" />
                    <div className="h-7 w-16 bg-slate-100 rounded-lg" />
                  </div>
                </div>
                <div className="mt-4 h-[120px] bg-slate-50 rounded-xl border border-slate-100" />
              </div>
            ))}
          </div>
        ) : (
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
          >
            <SortableContext
              items={sections.map((s) => s.id)}
              strategy={verticalListSortingStrategy}
            >
              <div className="space-y-3">
                {sections.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-20 text-center border-2 border-dashed border-slate-200 rounded-2xl bg-white">
                    <p className="text-sm font-semibold text-slate-500">
                      Henüz bölüm yok
                    </p>
                    <p className="text-xs text-slate-400 mt-1.5 max-w-xs">
                      Sağdaki panelden bir bölüm ekleyin. Burada görünecek ve
                      istediğiniz zaman yeniden düzenleyebilirsiniz.
                    </p>
                  </div>
                ) : (
                  sections.map((section) => (
                    <SectionCard
                      key={section.id}
                      section={section}
                      onEdit={() => openEditor(section)}
                      onDelete={() => handleDelete(section.id)}
                    />
                  ))
                )}
              </div>
            </SortableContext>
          </DndContext>
        )}
      </div>

      {/* ── Right panel: block picker (40%) ──────────────────────────────── */}
      <div className="flex-[2] shrink-0 min-w-[260px]">
        <div className="sticky top-6 max-h-[calc(100vh-7rem)]">
          <AddBlockPanel onAdd={handleAddBlock} />
        </div>
      </div>

      {/* ── Slide-over section editor ─────────────────────────────────────── */}
      {editingSection && editingContent !== null && (
        <SectionEditor
          key={editingSection.id}
          section={editingSection}
          content={editingContent}
          onContentChange={handleContentChange}
          onSave={commitSave}
          onClose={closeEditor}
        />
      )}
    </div>
  );
}

// ─── Save badge ───────────────────────────────────────────────────────────────

const BADGE: Record<Exclude<SaveStatus, "idle">, { text: string; cls: string }> =
  {
    saving: { text: "Kaydediliyor…", cls: "bg-amber-50 text-amber-600 border-amber-200" },
    saved: { text: "✓ Kaydedildi", cls: "bg-emerald-50 text-emerald-700 border-emerald-200" },
    error: { text: "Kayıt başarısız", cls: "bg-red-50 text-red-600 border-red-200" },
  };

function SaveBadge({ status }: { status: SaveStatus }) {
  if (status === "idle") return null;
  const { text, cls } = BADGE[status];
  return (
    <span className={`text-xs font-semibold px-3 py-1.5 rounded-full border ${cls}`}>
      {text}
    </span>
  );
}
