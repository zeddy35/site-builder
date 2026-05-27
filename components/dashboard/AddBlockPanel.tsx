"use client";

import * as LucideIcons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { BLOCK_META } from "@/components/blocks";

interface Props {
  onAdd: (type: string) => void;
}

export default function AddBlockPanel({ onAdd }: Props) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100 shrink-0">
        <h2 className="text-sm font-bold text-slate-900">Bölüm ekle</h2>
        <p className="text-xs text-slate-400 mt-0.5">
          Sayfaya eklemek için bir bloğa tıklayın
        </p>
      </div>

      <div className="overflow-y-auto flex-1 p-3 space-y-1">
        {Object.entries(BLOCK_META).map(([type, meta]) => {
          const Icon: LucideIcon | undefined =
            (LucideIcons[meta.icon as keyof typeof LucideIcons] as LucideIcon | undefined);

          return (
            <button
              key={type}
              onClick={() => onAdd(type)}
              className="group w-full flex items-start gap-3 px-3 py-3 rounded-xl text-left hover:bg-slate-50 border border-transparent hover:border-slate-200 transition-all"
            >
              <div className="w-8 h-8 rounded-lg bg-indigo-50 group-hover:bg-indigo-100 flex items-center justify-center shrink-0 transition-colors mt-0.5">
                {Icon ? (
                  <Icon size={15} className="text-indigo-600" />
                ) : (
                  <span className="text-xs font-bold text-indigo-400">
                    {type.charAt(0).toUpperCase()}
                  </span>
                )}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-slate-800 leading-tight">
                  {meta.label}
                </p>
                <p className="text-xs text-slate-400 mt-0.5 leading-snug">
                  {meta.description}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
