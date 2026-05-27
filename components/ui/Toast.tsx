"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";
import { v4 as uuid } from "uuid";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

export type ToastType = "success" | "error" | "info";

interface ToastItem {
  id: string;
  message: string;
  type: ToastType;
}

interface ToastContextValue {
  success: (msg: string) => void;
  error: (msg: string) => void;
  info: (msg: string) => void;
}

// ─── Context ─────────────────────────────────────────────────────────────────

const ToastContext = createContext<ToastContextValue>({
  success: () => {},
  error: () => {},
  info: () => {},
});

// ─── Provider ─────────────────────────────────────────────────────────────────

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const show = useCallback(
    (message: string, type: ToastType) => {
      const id = uuid();
      setToasts((prev) => [...prev, { id, message, type }]);
      setTimeout(() => dismiss(id), 3000);
    },
    [dismiss]
  );

  const success = useCallback((msg: string) => show(msg, "success"), [show]);
  const error = useCallback((msg: string) => show(msg, "error"), [show]);
  const info = useCallback((msg: string) => show(msg, "info"), [show]);

  return (
    <ToastContext.Provider value={{ success, error, info }}>
      {children}
      {/* Fixed container — bottom-right */}
      <div
        aria-live="polite"
        className="fixed bottom-5 right-5 z-[200] flex flex-col gap-2 items-end"
      >
        {toasts.map((t) => (
          <Toast key={t.id} item={t} onDismiss={() => dismiss(t.id)} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useToast() {
  return useContext(ToastContext);
}

// ─── Toast item ───────────────────────────────────────────────────────────────

const CONFIG: Record<
  ToastType,
  { Icon: typeof CheckCircle2; wrapCls: string; iconCls: string }
> = {
  success: {
    Icon: CheckCircle2,
    wrapCls: "bg-emerald-50 border-emerald-200 text-emerald-900",
    iconCls: "text-emerald-500",
  },
  error: {
    Icon: AlertCircle,
    wrapCls: "bg-red-50 border-red-200 text-red-900",
    iconCls: "text-red-500",
  },
  info: {
    Icon: Info,
    wrapCls: "bg-blue-50 border-blue-200 text-blue-900",
    iconCls: "text-blue-500",
  },
};

function Toast({
  item,
  onDismiss,
}: {
  item: ToastItem;
  onDismiss: () => void;
}) {
  const { Icon, wrapCls, iconCls } = CONFIG[item.type];

  return (
    <div
      role="alert"
      className={`flex items-start gap-3 px-4 py-3 rounded-xl border shadow-lg w-72 ${wrapCls}`}
    >
      <Icon size={16} className={`${iconCls} mt-0.5 shrink-0`} />
      <p className="flex-1 text-sm font-medium leading-snug">{item.message}</p>
      <button
        onClick={onDismiss}
        aria-label="Dismiss"
        className="shrink-0 opacity-50 hover:opacity-100 transition-opacity"
      >
        <X size={14} />
      </button>
    </div>
  );
}
