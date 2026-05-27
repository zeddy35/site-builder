"use client";

import { useRef, useState } from "react";
import { Upload, X, AlertTriangle } from "lucide-react";

const MAX_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

interface Props {
  value: string;
  onChange: (url: string) => void;
}

export default function ImageUploader({ value, onChange }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [sizeWarning, setSizeWarning] = useState(false);

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setSizeWarning(false);

    if (file.size > MAX_SIZE_BYTES) {
      setSizeWarning(true);
      // Still allow upload but warn the user
    }

    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const json = await res.json();
      if (json.url) onChange(json.url);
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (!file) return;
    // Synthetic change event via DataTransfer
    const dt = new DataTransfer();
    dt.items.add(file);
    if (inputRef.current) {
      inputRef.current.files = dt.files;
      inputRef.current.dispatchEvent(new Event("change", { bubbles: true }));
    }
  }

  return (
    <div className="space-y-2">
      {/* Current image preview */}
      {value && (
        <div className="relative w-full h-36 rounded-xl overflow-hidden border border-slate-200 bg-slate-100 group">
          <img
            src={value}
            alt="Mevcut yükleme"
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={() => onChange("")}
            className="absolute top-2 right-2 w-7 h-7 bg-white/90 hover:bg-white rounded-full shadow flex items-center justify-center text-slate-500 hover:text-red-500 transition-colors"
            aria-label="Görseli kaldır"
          >
            <X size={13} />
          </button>
        </div>
      )}

      {/* Drop zone */}
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
        className="w-full flex flex-col items-center justify-center gap-2 border-2 border-dashed border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/30 rounded-xl py-5 transition-all cursor-pointer"
        onClick={() => inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === "Enter" && inputRef.current?.click()}
        aria-label="Dosya yükle"
      >
        {uploading ? (
          <div className="w-5 h-5 border-2 border-slate-300 border-t-indigo-600 rounded-full animate-spin" />
        ) : (
          <Upload size={18} className="text-slate-400" />
        )}
        <p className="text-xs font-medium text-slate-500">
          {uploading
            ? "Yükleniyor…"
            : value
            ? "Yeni dosya sürükleyin veya değiştirmek için tıklayın"
            : "Dosya sürükleyin veya yüklemek için tıklayın"}
        </p>
        <p className="text-[10px] text-slate-400">Görsel ve video · Maks. 5 MB önerilir</p>
      </div>

      {/* Hidden file input */}
      <input
        ref={inputRef}
        type="file"
        accept="image/*,video/*"
        className="hidden"
        onChange={handleFile}
      />

      {/* Size warning */}
      {sizeWarning && (
        <p className="flex items-center gap-1.5 text-xs text-amber-600">
          <AlertTriangle size={12} className="shrink-0" />
          Dosya 5 MB&apos;tan büyük — yükleme yavaş olabilir.
        </p>
      )}

      {/* URL paste input (shown when no image set) */}
      {!value && (
        <input
          type="url"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Veya URL yapıştırın"
          className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900/20 focus:border-slate-400 transition-all"
        />
      )}
    </div>
  );
}
