import { InputHTMLAttributes, ReactNode, useState } from "react";
import { Eye, EyeOff } from "lucide-react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  icon: ReactNode;
  error?: string;
}

export function Input({ label, icon, error, type, ...rest }: InputProps) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";
  const inputType = isPassword ? (showPassword ? "text" : "password") : type;

  return (
    <div className="flex flex-col gap-1.5">
      <label className="font-mono text-[11px] uppercase tracking-widest text-void-600 font-medium">
        {label}
      </label>
      <div className="relative">
        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-void-600 pointer-events-none">
          {icon}
        </span>
        <input
          type={inputType}
          className={`w-full bg-void-900 border ${
            error ? "border-signal-red/60" : "border-void-700"
          } text-frost-100 font-body text-sm rounded-xl pl-10 pr-${isPassword ? "10" : "4"} py-3 outline-none
            focus:border-electric-500 focus:ring-1 focus:ring-electric-500/30
            placeholder:text-void-600 transition-all duration-200 autofill:bg-void-900`}
          {...rest}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-void-600 hover:text-electric-400 transition-colors"
            tabIndex={-1}
          >
            {showPassword ? (
              <EyeOff size={15} strokeWidth={2} />
            ) : (
              <Eye size={15} strokeWidth={2} />
            )}
          </button>
        )}
      </div>
      {error && (
        <p className="font-mono text-[11px] text-signal-red">{error}</p>
      )}
    </div>
  );
}
