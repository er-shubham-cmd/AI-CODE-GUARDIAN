import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-canvas text-slate-300">
        <div className="flex items-center gap-3 rounded-xl border border-border bg-surface px-6 py-4 text-sm">
          <span className="h-3 w-3 animate-ping rounded-full bg-accentCyan" />
          Loading AI Code Guardian workspace...
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/auth" state={{ from: location }} replace />;
  }

  return <>{children}</>;
}
