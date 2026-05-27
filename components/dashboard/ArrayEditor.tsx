"use client";

import { useState } from "react";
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
  useSortable,
  arrayMove,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, ChevronDown, ChevronRight, Plus, Trash2 } from "lucide-react";
import type { SectionContent } from "@/lib/types";
import ImageUploader from "./ImageUploader";

// ─── Internal item shape ──────────────────────────────────────────────────────

interface InternalItem extends SectionContent {
  __id: string;
}

function strip(items: InternalItem[]): SectionContent[] {
  return items.map(({ __id, ...rest }) => rest);
}

// ─── Props ────────────────────────────────────────────────────────────────────

interface Props {
  label: string;
  value: SectionContent[];
  onChange: (value: SectionContent[]) => void;
}

// ─── Root ─────────────────────────────────────────────────────────────────────

export default function ArrayEditor({ label, value, onChange }: Props) {
  const [items, setItems] = useState<InternalItem[]>(() =>
    value.map((item) => ({ ...item, __id: uuid() }))
  );
  const [openId, setOpenId] = useState<string | null>(
    // Auto-open the only item if there's just one
    items.length === 1 ? items[0].__id : null
  );

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  function emit(next: InternalItem[]) {
    setItems(next);
    onChange(strip(next));
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIdx = items.findIndex((i) => i.__id === active.id);
    const newIdx = items.findIndex((i) => i.__id === over.id);
    emit(arrayMove(items, oldIdx, newIdx));
  }

  function handleFieldChange(id: string, key: string, val: string) {
    const next = items.map((item) =>
      item.__id === id ? { ...item, [key]: val } : item
    );
    emit(next);
  }

  function handleRemove(id: string) {
    const next = items.filter((i) => i.__id !== id);
    emit(next);
    if (openId === id) setOpenId(null);
  }

  function handleAdd() {
    const template =
      items.length > 0
        ? Object.fromEntries(Object.keys(items[0]).filter((k) => k !== "__id").map((k) => [k, ""]))
        : {};
    const newItem: InternalItem = { ...template, __id: uuid() };
    const next = [...items, newItem];
    setItems(next);
    onChange(strip(next));
    setOpenId(newItem.__id);
  }

  const singularLabel = label.replace(/s$/, "");

  return (
    <div>
      <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
        {label}
      </label>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={items.map((i) => i.__id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="space-y-2">
            {items.map((item, idx) => (
              <ArrayItem
                key={item.__id}
                item={item}
                index={idx}
                singularLabel={singularLabel}
                isOpen={openId === item.__id}
                onToggle={() =>
                  setOpenId((prev) => (prev === item.__id ? null : item.__id))
                }
                onFieldChange={(key, val) =>
                  handleFieldChange(item.__id, key, val)
                }
                onRemove={() => handleRemove(item.__id)}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      <button
        type="button"
        onClick={handleAdd}
        className="mt-3 flex items-center gap-1.5 text-xs text-indigo-600 hover:text-indigo-700 font-semibold transition-colors"
      >
        <Plus size={13} /> {singularLabel.toLowerCase()} ekle
      </button>
    </div>
  );
}

// ─── Sortable item card ───────────────────────────────────────────────────────

interface ItemProps {
  item: InternalItem;
  index: number;
  singularLabel: string;
  isOpen: boolean;
  onToggle: () => void;
  onFieldChange: (key: string, val: string) => void;
  onRemove: () => void;
}

function ArrayItem({
  item,
  index,
  singularLabel,
  isOpen,
  onToggle,
  onFieldChange,
  onRemove,
}: ItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: item.__id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  // Summary: first string field value or fallback
  const summaryField = Object.entries(item).find(
    ([k, v]) => k !== "__id" && typeof v === "string" && (v as string).length > 0
  );
  const summary = summaryField ? (summaryField[1] as string) : `${singularLabel} ${index + 1}`;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`border rounded-xl overflow-hidden bg-white transition-shadow ${
        isDragging ? "shadow-xl border-indigo-200 opacity-90" : "border-slate-200"
      }`}
    >
      {/* Header row */}
      <div className="flex items-center gap-2 px-3 py-2.5">
        {/* Drag handle */}
        <button
          {...attributes}
          {...listeners}
          className="cursor-grab active:cursor-grabbing p-0.5 text-slate-300 hover:text-slate-500 transition-colors shrink-0"
          aria-label="Yeniden sıralamak için sürükle"
        >
          <GripVertical size={15} />
        </button>

        {/* Toggle collapse */}
        <button
          type="button"
          onClick={onToggle}
          className="flex items-center gap-2 flex-1 min-w-0 text-left"
        >
          {isOpen ? (
            <ChevronDown size={14} className="text-slate-400 shrink-0" />
          ) : (
            <ChevronRight size={14} className="text-slate-400 shrink-0" />
          )}
          <span className="text-xs font-semibold text-slate-700 truncate">
            {summary}
          </span>
        </button>

        {/* Remove */}
        <button
          type="button"
          onClick={onRemove}
          className="p-1 text-slate-300 hover:text-red-500 transition-colors shrink-0"
          aria-label="Öğeyi kaldır"
        >
          <Trash2 size={13} />
        </button>
      </div>

      {/* Expanded fields */}
      {isOpen && (
        <div className="px-4 pb-4 pt-1 space-y-4 border-t border-slate-100 bg-slate-50/40">
          {Object.entries(item)
            .filter(([k]) => k !== "__id")
            .map(([key, val]) => {
              if (typeof val !== "string") return null;
              const lk = key.toLowerCase();
              const isImage =
                lk.includes("image") ||
                lk.includes("avatar") ||
                lk.includes("logo");
              const isTextarea =
                lk.includes("body") ||
                lk.includes("description") ||
                lk.includes("quote");
              const subLabel = key
                .replace(/([A-Z])/g, " $1")
                .replace(/^./, (s) => s.toUpperCase())
                .trim();

              if (isImage) {
                return (
                  <div key={key}>
                    <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                      {subLabel}
                    </label>
                    <ImageUploader
                      value={val}
                      onChange={(url) => onFieldChange(key, url)}
                    />
                  </div>
                );
              }

              return (
                <div key={key}>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                    {subLabel}
                  </label>
                  {isTextarea ? (
                    <textarea
                      value={val}
                      rows={3}
                      onChange={(e) => onFieldChange(key, e.target.value)}
                      className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900/20 focus:border-slate-400 resize-none transition-all bg-white"
                    />
                  ) : (
                    <input
                      type="text"
                      value={val}
                      onChange={(e) => onFieldChange(key, e.target.value)}
                      className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900/20 focus:border-slate-400 transition-all bg-white"
                    />
                  )}
                </div>
              );
            })}
        </div>
      )}
    </div>
  );
}
