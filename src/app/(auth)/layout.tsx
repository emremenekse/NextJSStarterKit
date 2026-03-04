import type { ReactNode } from "react";
import { AuthLayoutShell } from "@/components/layout/auth-layout-shell";

interface AuthLayoutProps {
  children: ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return <AuthLayoutShell>{children}</AuthLayoutShell>;
}
