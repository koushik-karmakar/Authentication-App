import { useState, FormEvent } from "react";
import { User, Mail, Lock, ShieldCheck, ArrowRight } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { useToast } from "../hooks/useToast";
import { Input } from "./Input";
import { Button } from "./Button";

interface RegisterFormProps {
  onSwitch: () => void;
}

export function RegisterForm({ onSwitch }: RegisterFormProps) {
  const { register, loading } = useAuth();
  const { addToast } = useToast();
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    role: "USER" as "USER" | "ADMIN",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.username.trim()) e.username = "Username is required";
    else if (form.username.length < 3) e.username = "At least 3 characters";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "Invalid email";
    if (!form.password) e.password = "Password is required";
    else if (form.password.length < 6) e.password = "At least 6 characters";
    setErrors(e);
    return !Object.keys(e).length;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    try {
      await register(
        form.username.trim(),
        form.email.trim(),
        form.password,
        form.role,
      );
      addToast("success", "Account created! You can now sign in.");
      onSwitch();
    } catch (err) {
      addToast(
        "error",
        err instanceof Error ? err.message : "Registration failed",
      );
    }
  };

  return (
    <div className="animate-slide-up">
      <div className="mb-8">
        <h2 className="font-display text-3xl font-bold text-frost-100 mb-2 tracking-tight">
          Create account
        </h2>
        <p className="font-body text-sm text-void-600">
          Join the vault in seconds
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
        <Input
          label="Username"
          icon={<User size={15} strokeWidth={2} />}
          type="text"
          placeholder="doejohn"
          value={form.username}
          onChange={(e) => setForm((f) => ({ ...f, username: e.target.value }))}
          error={errors.username}
          autoComplete="username"
        />
        <Input
          label="Email"
          icon={<Mail size={15} strokeWidth={2} />}
          type="email"
          placeholder="user@domain.com"
          value={form.email}
          onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
          error={errors.email}
          autoComplete="email"
        />
        <Input
          label="Password"
          icon={<Lock size={15} strokeWidth={2} />}
          type="password"
          placeholder="Min. 6 characters"
          value={form.password}
          onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
          error={errors.password}
          autoComplete="new-password"
        />

        <div className="flex flex-col gap-1.5">
          <label className="font-mono text-[11px] uppercase tracking-widest text-void-600 font-medium">
            Role
          </label>
          <div className="grid grid-cols-2 gap-2">
            {(["USER", "ADMIN"] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setForm((f) => ({ ...f, role: r }))}
                className={`flex items-center gap-2 justify-center py-2.5 rounded-xl border font-mono text-xs uppercase tracking-widest transition-all duration-200 ${
                  form.role === r
                    ? "border-electric-500 bg-electric-500/10 text-electric-400"
                    : "border-void-700 bg-void-900 text-void-600 hover:border-void-600"
                }`}
              >
                <ShieldCheck size={13} strokeWidth={2} />
                {r}
              </button>
            ))}
          </div>
        </div>

        <Button type="submit" loading={loading} className="mt-2">
          <span>Create Account</span>
          <ArrowRight size={15} strokeWidth={2.5} />
        </Button>
      </form>

      <p className="mt-6 text-center font-body text-sm text-void-600">
        Already have an account?{" "}
        <button
          type="button"
          onClick={onSwitch}
          className="text-electric-400 hover:text-electric-300 font-medium transition-colors underline underline-offset-2"
        >
          Sign in
        </button>
      </p>
    </div>
  );
}
