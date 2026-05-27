"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import type { Section, SectionContent } from "@/lib/types";
import { BLOCK_META } from "@/components/blocks";
import ContentFieldRenderer from "./ContentFieldRenderer";

interface Props {
  section: Section;
  /** Controlled content — owned by PageEditor */
  content: SectionContent;
  onContentChange: (content: SectionContent) => void;
  /** Called with no args — PageEditor assembles the updated section */
  onSave: () => void;
  onClose: () => void;
}

export default function SectionEditor({
  section,
  content,
  onContentChange,
  onSave,
  onClose,
}: Props) {
  const [visible, setVisible] = useState(false);

  // Slide-in animation
  useEffect(() => {
    const id = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(id);
  }, []);

  // Escape to close
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const meta = BLOCK_META[section.type];

  function handleChange(key: string, value: SectionContent[string]) {
    onContentChange({ ...content, [key]: value });
  }

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/25 z-40 backdrop-blur-[1px]"
        onClick={onClose}
      />

      {/* Panel */}
      <div
        className={`fixed top-0 right-0 h-screen w-[420px] bg-white border-l border-slate-200 shadow-2xl z-50 flex flex-col transition-transform duration-300 ease-out ${
          visible ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-start justify-between px-5 py-4 border-b border-slate-100 shrink-0">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-indigo-500">
              Bölüm düzenleniyor
            </p>
            <h2 className="text-sm font-bold text-slate-900 mt-1">
              {meta?.label ?? section.type}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors mt-0.5"
            aria-label="Düzenleyiciyi kapat"
          >
            <X size={17} />
          </button>
        </div>

        {/* Fields — scrollable */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5">
          {Object.entries(content).map(([key, value]) => (
            <ContentFieldRenderer
              key={key}
              fieldKey={key}
              value={value}
              onChange={(newVal) => handleChange(key, newVal)}
            />
          ))}
        </div>

        {/* Footer */}
        <div className="px-5 py-4 border-t border-slate-100 flex gap-2.5 shrink-0">
          <button
            onClick={onSave}
            className="flex-1 bg-slate-900 hover:bg-slate-700 text-white text-sm font-bold py-2.5 rounded-xl transition-colors"
          >
            Değişiklikleri kaydet
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2.5 text-sm font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors"
          >
            İptal
          </button>
        </div>
      </div>
    </>
  );
}
