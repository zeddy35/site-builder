"use client";

import { Plus, X } from "lucide-react";
import type { SectionContent } from "@/lib/types";
import ImageUploader from "./ImageUploader";
import ArrayEditor from "./ArrayEditor";

// ─── Props ────────────────────────────────────────────────────────────────────

interface Props {
  fieldKey: string;
  value: SectionContent[string];
  onChange: (value: SectionContent[string]) => void;
}

// ─── Shared styling ───────────────────────────────────────────────────────────

export const INPUT_CLS =
  "w-full border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900/20 focus:border-slate-400 transition-all bg-white";

export function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
      {children}
    </label>
  );
}

export function toLabel(key: string) {
  return key
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (s) => s.toUpperCase())
    .trim();
}

// ─── Root renderer ────────────────────────────────────────────────────────────

export default function ContentFieldRenderer({ fieldKey, value, onChange }: Props) {
  // Array branch → ArrayEditor (object arrays) or StringArrayEditor
  if (Array.isArray(value)) {
    const isObjectArray =
      value.length === 0 ||
      (typeof value[0] === "object" && value[0] !== null);

    if (isObjectArray) {
      return (
        <ArrayEditor
          label={toLabel(fieldKey)}
          value={value as SectionContent[]}
          onChange={(items) => onChange(items)}
        />
      );
    }
    return (
      <StringArrayEditor
        label={toLabel(fieldKey)}
        items={value as string[]}
        onChange={(items) => onChange(items)}
      />
    );
  }

  // Nested object branch — not used in current blocks
  if (typeof value === "object" && value !== null) return null;

  // String branch
  const lk = fieldKey.toLowerCase();
  const str = (value as string) ?? "";

  // Select for enum-like fields
  if (lk === "imageposition") {
    return (
      <div>
        <FieldLabel>{toLabel(fieldKey)}</FieldLabel>
        <select
          value={str}
          onChange={(e) => onChange(e.target.value)}
          className={INPUT_CLS}
        >
          <option value="right">Sağ</option>
          <option value="left">Sol</option>
        </select>
      </div>
    );
  }

  // Image / video upload
  if (lk.includes("image") || lk.includes("avatar") || lk.includes("logo")) {
    return (
      <div>
        <FieldLabel>{toLabel(fieldKey)}</FieldLabel>
        <ImageUploader value={str} onChange={(url) => onChange(url)} />
      </div>
    );
  }

  // Color picker + text
  if (lk.includes("color") || lk.includes("overlay")) {
    return (
      <div>
        <FieldLabel>{toLabel(fieldKey)}</FieldLabel>
        <div className="flex items-center gap-2">
          <input
            type="color"
            value={str.startsWith("rgba") ? "#000000" : str || "#000000"}
            onChange={(e) => onChange(e.target.value)}
            className="w-9 h-9 rounded-lg border border-slate-200 cursor-pointer p-0.5 shrink-0"
          />
          <input
            type="text"
            value={str}
            onChange={(e) => onChange(e.target.value)}
            placeholder="ör. rgba(0,0,0,0.5) veya #1a1a1a"
            className={INPUT_CLS}
          />
        </div>
      </div>
    );
  }

  // Textarea
  if (
    lk.includes("body") ||
    lk.includes("description") ||
    lk.includes("quote") ||
    lk.includes("subtitle")
  ) {
    return (
      <div>
        <FieldLabel>{toLabel(fieldKey)}</FieldLabel>
        <textarea
          value={str}
          onChange={(e) => onChange(e.target.value)}
          rows={4}
          className={`${INPUT_CLS} resize-none`}
        />
      </div>
    );
  }

  // Default: text input
  return (
    <div>
      <FieldLabel>{toLabel(fieldKey)}</FieldLabel>
      <input
        type="text"
        value={str}
        onChange={(e) => onChange(e.target.value)}
        className={INPUT_CLS}
      />
    </div>
  );
}

// ─── String array editor (stays inline — simple enough) ───────────────────────

function StringArrayEditor({
  label,
  items,
  onChange,
}: {
  label: string;
  items: string[];
  onChange: (items: string[]) => void;
}) {
  return (
    <div>
      <FieldLabel>{label}</FieldLabel>
      <div className="space-y-2">
        {items.map((item, i) => (
          <div key={i} className="flex items-center gap-2">
            <input
              type="text"
              value={item}
              onChange={(e) => {
                const next = [...items];
                next[i] = e.target.value;
                onChange(next);
              }}
              className={INPUT_CLS}
            />
            <button
              type="button"
              onClick={() => onChange(items.filter((_, j) => j !== i))}
              className="p-1.5 text-slate-400 hover:text-red-500 transition-colors shrink-0"
              aria-label="Kaldır"
            >
              <X size={14} />
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() => onChange([...items, ""])}
          className="flex items-center gap-1.5 text-xs text-indigo-600 hover:text-indigo-700 font-semibold transition-colors"
        >
          <Plus size={13} /> Öğe ekle
        </button>
      </div>
    </div>
  );
}

