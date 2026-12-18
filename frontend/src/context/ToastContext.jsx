import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";

const ToastContext = createContext(null);

const TONES = {
  success: { icon: "task_alt", className: "bg-emerald-700 text-white" },
  error: { icon: "error", className: "bg-rose-700 text-white" },
  info: { icon: "info", className: "bg-brand-strong text-white" },
};

// One provider above the routes, so a toast shown just before navigate()
// is still on screen on the next page.
export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);
  const timer = useRef(null);

  const showToast = useCallback((text, tone = "success") => {
    clearTimeout(timer.current);
    setToast({ text, tone });
    timer.current = setTimeout(() => setToast(null), 4000);
  }, []);

  useEffect(() => () => clearTimeout(timer.current), []);

  const value = useMemo(() => ({ showToast }), [showToast]);
  const style = toast ? TONES[toast.tone] || TONES.info : null;

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-[100] flex justify-center px-4">
        {toast && (
          <p className={`pointer-events-auto flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-medium shadow-lg ${style.className}`}>
            <span aria-hidden="true" className="material-symbols-outlined text-[20px]">{style.icon}</span>
            {toast.text}
          </p>
        )}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) throw new Error("useToast must be used inside <ToastProvider>.");
  return context;
}
