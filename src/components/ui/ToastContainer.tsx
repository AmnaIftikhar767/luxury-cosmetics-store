"use client";

import React from "react";
import { useStore } from "@/context/StoreContext";
import { CheckCircle2, Info, AlertTriangle, X } from "lucide-react";

export default function ToastContainer() {
  const { toasts, removeToast } = useStore();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {toasts.map((t) => (
        <div
          key={t.id}
          className="pointer-events-auto p-4 rounded-xl shadow-2xl bg-[#1A0206] text-[#FAF7F2] border border-[#D4AF37]/40 flex items-start justify-between gap-3 animate-in slide-in-from-bottom-5 duration-300"
          role="alert"
        >
          <div className="flex items-start gap-2.5">
            {t.type === "success" && <CheckCircle2 className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-0.5" />}
            {t.type === "info" && <Info className="w-5 h-5 text-[#C97A85] flex-shrink-0 mt-0.5" />}
            {t.type === "warning" && <AlertTriangle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />}
            <div>
              <p className="font-serif-luxury text-sm font-medium text-[#FAF7F2]">{t.title}</p>
              <p className="text-xs text-[#FAF7F2]/80 mt-0.5 font-light leading-snug">{t.description}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => removeToast(t.id)}
            className="text-gray-400 hover:text-white p-1"
            aria-label="Dismiss toast"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
}
