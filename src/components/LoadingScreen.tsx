import { ShieldCheck } from "lucide-react";

export function LoadingScreen() {
  return (
    <div className="min-h-screen bg-void-950 flex items-center justify-center">
      <div className="flex flex-col items-center gap-5 animate-fade-in">
        <div className="w-16 h-16 rounded-2xl bg-electric-500/10 border border-electric-500/30 flex items-center justify-center animate-glow-pulse">
          <ShieldCheck
            size={28}
            className="text-electric-400"
            strokeWidth={1.5}
          />
        </div>
        <div className="flex items-center gap-2">
          <div
            className="w-1.5 h-1.5 rounded-full bg-electric-500 animate-bounce"
            style={{ animationDelay: "0ms" }}
          />
          <div
            className="w-1.5 h-1.5 rounded-full bg-electric-500 animate-bounce"
            style={{ animationDelay: "150ms" }}
          />
          <div
            className="w-1.5 h-1.5 rounded-full bg-electric-500 animate-bounce"
            style={{ animationDelay: "300ms" }}
          />
        </div>
        <p className="font-mono text-xs uppercase tracking-widest text-void-600">
          Restoring session…
        </p>
      </div>
    </div>
  );
}
