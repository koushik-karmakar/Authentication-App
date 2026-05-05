import { useState } from "react";
import { useAuth } from "./hooks/useAuth";
import { AuthLayout } from "./components/AuthLayout";
import { LoginForm } from "./components/LoginForm";
import { RegisterForm } from "./components/RegisterForm";
import { Dashboard } from "./components/Dashboard";
import { ToastContainer } from "./components/ToastContainer";
import { LoadingScreen } from "./components/LoadingScreen";
import { AuthView } from "./types";

function AppContent() {
  const { user, initializing } = useAuth();
  const [view, setView] = useState<AuthView>("login");

  if (initializing) return <LoadingScreen />;

  if (user) {
    return (
      <>
        <div className="min-h-screen bg-void-950 bg-grid-void bg-grid flex items-center justify-center px-6 py-12">
          <div className="w-full max-w-md">
            <Dashboard />
          </div>
        </div>
        <ToastContainer />
      </>
    );
  }

  return (
    <>
      <AuthLayout>
        {view === "login" ? (
          <LoginForm onSwitch={() => setView("register")} />
        ) : (
          <RegisterForm onSwitch={() => setView("login")} />
        )}
      </AuthLayout>
      <ToastContainer />
    </>
  );
}

export default function App() {
  return <AppContent />;
}
