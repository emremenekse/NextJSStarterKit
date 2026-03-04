"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AUTH_CONFIG } from "@/config/auth.config";
import { useAuth } from "@/components/providers/auth-provider";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { isAuthenticated, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      const nextQuery = pathname ? `?next=${encodeURIComponent(pathname)}` : "";
      router.replace(`${AUTH_CONFIG.LOGIN_PATH}${nextQuery}`);
    }
  }, [isAuthenticated, loading, pathname, router]);

  if (loading) {
    return <div className="p-6 text-sm text-slate-500">Loading session...</div>;
  }

  if (!isAuthenticated) {
    return null;
  }

  return <>{children}</>;
}
