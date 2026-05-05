import { ReactNode } from "react";
import { ShieldCheck } from "lucide-react";

interface AuthLayoutProps {
  children: ReactNode;
}

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen bg-void-950 bg-grid-void bg-grid flex">
      <div className="hidden lg:flex flex-col flex-1 relative overflow-hidden border-r border-void-800">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-electric-500/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] bg-electric-500/10 rounded-full blur-[60px] pointer-events-none" />

        <div className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-electric-500/20 to-transparent animate-scan" />

        <div className="relative z-10 flex flex-col items-center justify-center h-full px-16 gap-10">
          <div className="w-20 h-20 rounded-2xl bg-electric-500/10 border border-electric-500/30 flex items-center justify-center animate-glow-pulse">
            <ShieldCheck
              size={36}
              className="text-electric-400"
              strokeWidth={1.5}
            />
          </div>

          <div className="text-center">
            <h1 className="font-display text-5xl font-extrabold text-frost-100 tracking-tighter mb-3">
              Auth<span className="text-electric-400">Vault</span>
            </h1>
            <p className="font-body text-void-600 text-base leading-relaxed max-w-xs">
              A production-grade authentication flow built on FreeAPI — secure,
              fast, minimal.
            </p>
          </div>

          <div className="flex flex-col gap-3 w-full max-w-[260px]">
            {[
              "Cookie-based session auth",
              "Role-based access control",
              "Input validation & error states",
              "Protected current-user endpoint",
            ].map((feat) => (
              <div key={feat} className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-electric-500 shrink-0" />
                <span className="font-body text-sm text-void-600">{feat}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-8 left-8 right-8 flex justify-between opacity-20">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="flex flex-col gap-1.5">
              {Array.from({ length: 5 }).map((_, j) => (
                <div
                  key={j}
                  className="w-1 h-1 rounded-full bg-electric-500"
                  style={{ opacity: Math.random() > 0.5 ? 1 : 0.3 }}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-1 items-center justify-center px-6 py-12 lg:max-w-[520px]">
        <div className="w-full max-w-[400px]">
          <div className="lg:hidden flex items-center gap-3 mb-10">
            <div className="w-9 h-9 rounded-xl bg-electric-500/10 border border-electric-500/30 flex items-center justify-center">
              <ShieldCheck
                size={18}
                className="text-electric-400"
                strokeWidth={1.5}
              />
            </div>
            <span className="font-display text-xl font-bold text-frost-100">
              Auth<span className="text-electric-400">Vault</span>
            </span>
          </div>

          {children}
        </div>
      </div>
    </div>
  );
}
