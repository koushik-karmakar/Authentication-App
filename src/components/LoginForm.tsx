import { useState, FormEvent } from "react";
import { User, Lock, ArrowRight } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { useToast } from "../hooks/useToast";
import { Input } from "./Input";
import { Button } from "./Button";

interface LoginFormProps {
  onSwitch: () => void;
}

export function LoginForm({ onSwitch }: LoginFormProps) {
  const { login, loading } = useAuth();
  const { addToast } = useToast();
  const [form, setForm] = useState({ username: "", password: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.username.trim()) e.username = "Username is required";
    if (!form.password) e.password = "Password is required";
    setErrors(e);
    return !Object.keys(e).length;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    try {
      await login(form.username.trim(), form.password);
      addToast("success", "Welcome back! You are now signed in.");
    } catch (err) {
      addToast("error", err instanceof Error ? err.message : "Login failed");
    }
  };

  return (
    <div className="animate-slide-up">
      <div className="mb-8">
        <h2 className="font-display text-3xl font-bold text-frost-100 mb-2 tracking-tight">
          Sign in
        </h2>
        <p className="font-body text-sm text-void-600">
          Access your secure vault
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
          label="Password"
          icon={<Lock size={15} strokeWidth={2} />}
          type="password"
          placeholder="••••••••"
          value={form.password}
          onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
          error={errors.password}
          autoComplete="current-password"
        />

        <Button type="submit" loading={loading} className="mt-2">
          <span>Sign In</span>
          <ArrowRight size={15} strokeWidth={2.5} />
        </Button>
      </form>

      <p className="mt-6 text-center font-body text-sm text-void-600">
        No account?{" "}
        <button
          type="button"
          onClick={onSwitch}
          className="text-electric-400 hover:text-electric-300 font-medium transition-colors underline underline-offset-2"
        >
          Create one
        </button>
      </p>
    </div>
  );
}
