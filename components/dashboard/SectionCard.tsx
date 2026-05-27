"use client";

import { Component, type ReactNode } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, Pencil, Trash2 } from "lucide-react";
import * as LucideIcons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { BLOCK_META, BLOCK_REGISTRY } from "@/components/blocks";
import type { Section } from "@/lib/types";

// ─── Preview error boundary ───────────────────────────────────────────────────

class PreviewBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError)
      return (
        <div className="w-full h-full flex items-center justify-center text-xs text-slate-300 select-none">
          Önizleme mevcut değil
        </div>
      );
    return this.props.children;
  }
}

// ─── Props ────────────────────────────────────────────────────────────────────

interface Props {
  section: Section;
  onEdit: () => void;
  onDelete: () => void;
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function SectionCard({ section, onEdit, onDelete }: Props) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: section.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const meta = BLOCK_META[section.type];
  const Icon: LucideIcon | undefined = meta?.icon
    ? (LucideIcons[meta.icon as keyof typeof LucideIcons] as
        | LucideIcon
        | undefined)
    : undefined;

  const Block = BLOCK_REGISTRY[section.type];

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`bg-white border rounded-2xl overflow-hidden transition-shadow ${
        isDragging
          ? "shadow-2xl border-indigo-200 opacity-90 z-50"
          : "shadow-sm border-slate-200 hover:shadow-md"
      }`}
    >
      {/* ── Top row ─────────────────────────────────────────────────────── */}
      <div className="flex items-center gap-3 p-4">
        {/* Drag handle */}
        <button
          {...attributes}
          {...listeners}
          className="cursor-grab active:cursor-grabbing p-1 text-slate-300 hover:text-slate-500 rounded transition-colors shrink-0"
          aria-label="Yeniden sıralamak için sürükle"
        >
          <GripVertical size={18} />
        </button>

        {/* Icon badge */}
        <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center shrink-0">
          {Icon ? (
            <Icon size={17} className="text-indigo-600" />
          ) : (
            <span className="text-xs font-bold text-indigo-400">
              {section.type.charAt(0).toUpperCase()}
            </span>
          )}
        </div>

        {/* Label */}
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-slate-900 leading-tight truncate">
            {meta?.label ?? section.type}
          </p>
          {meta?.description && (
            <p className="text-xs text-slate-400 mt-0.5 truncate">
              {meta.description}
            </p>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1 shrink-0">
          <button
            onClick={onEdit}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
          >
            <Pencil size={12} />
            Düzenle
          </button>
          <button
            onClick={onDelete}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-red-500 hover:text-red-700 hover:bg-red-50 transition-colors"
          >
            <Trash2 size={12} />
            Sil
          </button>
        </div>
      </div>

      {/* ── Live preview ─────────────────────────────────────────────────── */}
      {Block && (
        <div
          className="relative h-[120px] overflow-hidden border-t border-slate-100 bg-slate-50"
          aria-hidden="true"
        >
          {/* Scale wrapper: content renders at 4× then shrinks to 25% */}
          <div
            className="absolute top-0 left-0 origin-top-left pointer-events-none select-none"
            style={{
              transform: "scale(0.25)",
              width: "400%",
              height: "480px",
            }}
          >
            <PreviewBoundary>
              <Block content={section.content} />
            </PreviewBoundary>
          </div>

          {/* Glass overlay prevents mouse events leaking to scaled children */}
          <div className="absolute inset-0" />
        </div>
      )}
    </div>
  );
}
