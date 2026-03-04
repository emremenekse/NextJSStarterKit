"use client";

import { createContext, useContext, useMemo } from "react";
import { toast as pushToast } from "@/components/ui/use-toast";

type ToastContextValue = {
  success: (message: string, title?: string) => void;
  error: (message: string, title?: string) => void;
  warning: (message: string, title?: string) => void;
  info: (message: string, title?: string) => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

interface AppToastProviderProps {
  children: React.ReactNode;
}

export function AppToastProvider({ children }: AppToastProviderProps) {
  const value = useMemo<ToastContextValue>(
    () => ({
      success: (message: string, title = "Success") => {
        pushToast({ variant: "success", title, description: message });
      },
      error: (message: string, title = "Error") => {
        pushToast({ variant: "destructive", title, description: message });
      },
      warning: (message: string, title = "Warning") => {
        pushToast({ variant: "warning", title, description: message });
      },
      info: (message: string, title = "Info") => {
        pushToast({ variant: "default", title, description: message });
      },
    }),
    []
  );

  return <ToastContext.Provider value={value}>{children}</ToastContext.Provider>;
}

export function useNotify() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useNotify must be used within AppToastProvider");
  }
  return context;
}
