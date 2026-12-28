"use client";

/** Toasts mínimos sin dependencias: un CustomEvent en window que escucha <Toaster />. */
export const TOAST_EVENT = "promptear:toast";

export function toast(message: string) {
  window.dispatchEvent(new CustomEvent<string>(TOAST_EVENT, { detail: message.slice(0, 120) }));
}
