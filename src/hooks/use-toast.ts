"use client";

import { toast as toastManager } from "@/components/ui/toast";

type ToastVariant = "default" | "destructive";

interface ToastOptions {
  title?: string;
  description?: string;
  variant?: ToastVariant;
  action?: React.ReactNode;
  duration?: number;
}

/**
 * Compatibility hook that wraps the base-ui toast manager
 * with the familiar shadcn useToast() API signature.
 */
export function useToast() {
  const toast = (options: ToastOptions) => {
    const { title, description, variant = "default", duration } = options;

    toastManager.add({
      type: variant === "destructive" ? "error" : "success",
      title: title ?? "",
      description: description ?? "",
      // base-ui handles duration via timeout or similar parameter in Toast.Root
    });
  };

  return { toast };
}

/**
 * Standalone toast function for use outside components.
 */
export function toast(options: ToastOptions) {
  const { title, description, variant = "default" } = options;

  toastManager.add({
    type: variant === "destructive" ? "error" : "success",
    title: title ?? "",
    description: description ?? "",
  });
}
