"use client";

import { toast as pushToast } from "@/components/ui/use-toast";

export const toast = {
  success(message: string) {
    pushToast({
      variant: "success",
      title: "Success",
      description: message,
    });
  },
  error(message: string) {
    pushToast({
      variant: "destructive",
      title: "Error",
      description: message,
    });
  },
  warning(message: string) {
    pushToast({
      variant: "warning",
      title: "Warning",
      description: message,
    });
  },
  info(message: string) {
    pushToast({
      variant: "default",
      title: "Info",
      description: message,
    });
  },
};
