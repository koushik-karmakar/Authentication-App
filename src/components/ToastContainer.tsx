import { CheckCircle, XCircle, Info, X } from "lucide-react";
import { useToast } from "../hooks/useToast";
import { Toast } from "../types";

const icons = {
  success: (
    <CheckCircle
      size={16}
      strokeWidth={2}
      className="text-signal-green shrink-0"
    />
  ),
  error: (
    <XCircle size={16} strokeWidth={2} className="text-signal-red shrink-0" />
  ),
  info: (
    <Info size={16} strokeWidth={2} className="text-electric-400 shrink-0" />
  ),
};

const borders = {
  success: "border-signal-green/30",
  error: "border-signal-red/30",
  info: "border-electric-400/30",
};

function ToastItem({ toast }: { toast: Toast }) {
  const { removeToast } = useToast();
  return (
    <div
      className={`flex items-start gap-3 bg-void-800/95 backdrop-blur border ${borders[toast.type]} rounded-xl px-4 py-3 shadow-2xl min-w-[280px] max-w-sm animate-slide-up`}
    >
      {icons[toast.type]}
      <p className="font-body text-sm text-frost-200 flex-1 leading-snug">
        {toast.message}
      </p>
      <button
        onClick={() => removeToast(toast.id)}
        className="text-void-600 hover:text-frost-400 transition-colors mt-0.5"
      >
        <X size={14} strokeWidth={2} />
      </button>
    </div>
  );
}

export function ToastContainer() {
  const { toasts } = useToast();
  if (!toasts.length) return null;
  return (
    <div className="fixed top-5 right-5 z-50 flex flex-col gap-2">
      {toasts.map((t) => (
        <ToastItem key={t.id} toast={t} />
      ))}
    </div>
  );
}
