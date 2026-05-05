import { useAuth } from "../hooks/useAuth";
import { useToast } from "../hooks/useToast";
import { Button } from "./Button";
import {
  User,
  Mail,
  Shield,
  LogOut,
  Calendar,
  Hash,
  CheckCircle,
  Lock,
} from "lucide-react";

export function Dashboard() {
  const { user, logout, loading } = useAuth();
  const { addToast } = useToast();

  const handleLogout = async () => {
    try {
      await logout();
      addToast("info", "You have been signed out.");
    } catch {
      addToast("error", "Logout failed. Please try again.");
    }
  };

  if (!user) return null;

  const joined = user.createdAt
    ? new Date(user.createdAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "Unknown";

  const fields = [
    {
      label: "User ID",
      value: user._id,
      icon: <Hash size={14} strokeWidth={2} />,
    },
    {
      label: "Username",
      value: user.username,
      icon: <User size={14} strokeWidth={2} />,
    },
    {
      label: "Email",
      value: user.email,
      icon: <Mail size={14} strokeWidth={2} />,
    },
    {
      label: "Role",
      value: user.role,
      icon: <Shield size={14} strokeWidth={2} />,
    },
    {
      label: "Member Since",
      value: joined,
      icon: <Calendar size={14} strokeWidth={2} />,
    },
  ];

  return (
    <div className="animate-fade-in w-full">
      <div className="flex items-start justify-between mb-8 gap-4 flex-wrap">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest text-void-600 mb-1">
            Authenticated Session
          </p>
          <h2 className="font-display text-3xl font-bold text-frost-100 tracking-tight">
            Welcome back,
          </h2>
          <h2 className="font-display text-3xl font-bold text-electric-400 tracking-tight">
            {user.username}
          </h2>
        </div>
        <div className="flex items-center gap-2 bg-signal-green/10 border border-signal-green/30 text-signal-green px-3 py-1.5 rounded-full">
          <CheckCircle size={13} strokeWidth={2.5} />
          <span className="font-mono text-xs uppercase tracking-wider">
            Active
          </span>
        </div>
      </div>

      <div className="flex items-center gap-4 mb-8 p-4 bg-void-800/50 border border-void-700 rounded-2xl">
        <div className="w-14 h-14 rounded-xl bg-electric-500/10 border border-electric-500/30 flex items-center justify-center shrink-0">
          {user.avatar?.url ? (
            <img
              src={user.avatar.url}
              alt={user.username}
              className="w-full h-full object-cover rounded-xl"
            />
          ) : (
            <User size={22} className="text-electric-400" strokeWidth={1.5} />
          )}
        </div>
        <div>
          <p className="font-display text-base font-semibold text-frost-100">
            {user.username}
          </p>
          <p className="font-body text-sm text-void-600">{user.email}</p>
        </div>
        <div className="ml-auto">
          <span className="font-mono text-[11px] uppercase tracking-widest text-void-600 bg-void-900 border border-void-700 px-3 py-1.5 rounded-lg">
            {user.role}
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-3 mb-8">
        {fields.map((f) => (
          <div
            key={f.label}
            className="flex items-center gap-3 p-4 bg-void-900 border border-void-800 rounded-xl hover:border-void-700 transition-colors"
          >
            <span className="text-void-600 shrink-0">{f.icon}</span>
            <div className="min-w-0 flex-1">
              <p className="font-mono text-[10px] uppercase tracking-widest text-void-600 mb-0.5">
                {f.label}
              </p>
              <p className="font-body text-sm text-frost-200 truncate">
                {f.value}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2.5 mb-6 px-4 py-3 bg-electric-500/5 border border-electric-500/20 rounded-xl">
        <Lock
          size={14}
          strokeWidth={2}
          className="text-electric-400 shrink-0"
        />
        <p className="font-mono text-[11px] text-void-600 leading-snug">
          Session active · Protected by FreeAPI auth module
        </p>
      </div>

      <Button variant="danger" loading={loading} onClick={handleLogout}>
        <LogOut size={15} strokeWidth={2} />
        <span>Sign Out</span>
      </Button>
    </div>
  );
}
