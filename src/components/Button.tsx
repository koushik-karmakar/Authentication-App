import { ButtonHTMLAttributes, ReactNode } from "react";
import { Loader2 } from "lucide-react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean;
  variant?: "primary" | "ghost" | "danger";
  children: ReactNode;
}

const variants = {
  primary: `bg-electric-500 hover:bg-electric-400 text-void-950 font-semibold
             shadow-[0_0_24px_-4px_rgba(14,165,233,0.5)] hover:shadow-[0_0_32px_-4px_rgba(14,165,233,0.7)]`,
  ghost: `bg-void-800 hover:bg-void-700 border border-void-700 hover:border-void-600 text-frost-200`,
  danger: `bg-signal-red/10 hover:bg-signal-red/20 border border-signal-red/30 text-signal-red`,
};

export function Button({
  loading,
  variant = "primary",
  children,
  disabled,
  ...rest
}: ButtonProps) {
  return (
    <button
      disabled={disabled || loading}
      className={`relative flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-body text-sm
        transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed
        ${variants[variant]} w-full`}
      {...rest}
    >
      {loading ? (
        <Loader2 size={16} strokeWidth={2.5} className="animate-spin" />
      ) : null}
      {children}
    </button>
  );
}
