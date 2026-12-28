"use client";

import type { Lang, Variable } from "./schema";
import { buildPromptText } from "./template";
import { toast } from "./toast";

export async function copyText(text: string, okMessage: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    toast(okMessage);
    return true;
  } catch {
    toast("No se pudo copiar. Abrí el prompt y copialo a mano.");
    return false;
  }
}

/** Copia el prompt en el idioma elegido, con los valores por defecto de las variables y el cierre. */
export function copyPrompt(
  prompt: Record<Lang, string>,
  variables: Variable[],
  lang: Lang,
  ref: { category: string; slug: string },
) {
  return copyText(buildPromptText(prompt[lang], variables, {}, lang, ref), `Prompt copiado (${lang.toUpperCase()})`);
}

/** Comparte con la Web Share API si existe; si no, copia el enlace. Sólo URLs del propio sitio. */
export async function sharePath(path: string, title: string): Promise<"nativo" | "enlace" | null> {
  const url = new URL(path, window.location.origin);
  if (url.origin !== window.location.origin) return null;
  if (typeof navigator.share === "function") {
    try {
      await navigator.share({ title, url: url.href });
      return "nativo";
    } catch (e) {
      if (e instanceof DOMException && e.name === "AbortError") return null;
    }
  }
  return (await copyText(url.href, "Enlace copiado")) ? "enlace" : null;
}
