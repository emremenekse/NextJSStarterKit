"use client";

import * as React from "react";
import type { ToastActionElement, ToastProps } from "@/components/ui/toast";

const TOAST_LIMIT = 3;
const TOAST_REMOVE_DELAY = 2500;

type ToasterToast = ToastProps & {
  id: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  action?: ToastActionElement;
};

type ToastState = {
  toasts: ToasterToast[];
};

const toastTimeouts = new Map<string, ReturnType<typeof setTimeout>>();

const listeners: Array<(state: ToastState) => void> = [];

let memoryState: ToastState = { toasts: [] };

function genId() {
  return Math.random().toString(36).slice(2, 10);
}

function dispatch(state: ToastState) {
  memoryState = state;
  listeners.forEach((listener) => listener(memoryState));
}

function addToRemoveQueue(toastId: string) {
  if (toastTimeouts.has(toastId)) {
    return;
  }

  const timeout = setTimeout(() => {
    toastTimeouts.delete(toastId);
    dispatch({
      toasts: memoryState.toasts.filter((toast) => toast.id !== toastId),
    });
  }, TOAST_REMOVE_DELAY);

  toastTimeouts.set(toastId, timeout);
}

function toast({ ...props }: Omit<ToasterToast, "id">) {
  const id = genId();

  const update = (next: ToasterToast) =>
    dispatch({
      toasts: memoryState.toasts.map((toast) => (toast.id === id ? { ...toast, ...next } : toast)),
    });

  const dismiss = () => {
    dispatch({
      toasts: memoryState.toasts.map((toast) => (toast.id === id ? { ...toast, open: false } : toast)),
    });

    addToRemoveQueue(id);
  };

  dispatch({
    toasts: [{ ...props, id, open: true, onOpenChange: (open: boolean) => !open && dismiss() }, ...memoryState.toasts].slice(0, TOAST_LIMIT),
  });

  return { id, dismiss, update };
}

function useToast() {
  const [state, setState] = React.useState<ToastState>(memoryState);

  React.useEffect(() => {
    listeners.push(setState);

    return () => {
      const index = listeners.indexOf(setState);
      if (index > -1) {
        listeners.splice(index, 1);
      }
    };
  }, []);

  return {
    ...state,
    toast,
    dismiss: (toastId?: string) => {
      if (toastId) {
        dispatch({
          toasts: memoryState.toasts.map((item) => (item.id === toastId ? { ...item, open: false } : item)),
        });
        addToRemoveQueue(toastId);
        return;
      }

      memoryState.toasts.forEach((item) => addToRemoveQueue(item.id));
      dispatch({
        toasts: memoryState.toasts.map((item) => ({ ...item, open: false })),
      });
    },
  };
}

export { toast, useToast };
