import type { Variable } from "./schema";

// Caracteres de control (excepto salto de línea y tab) y marcadores bidi
// que podrían usarse para ocultar instrucciones dentro del prompt copiado.
const UNSAFE_CHARS = new RegExp("[\\u0000-\\u0008\\u000B\\u000C\\u000E-\\u001F\\u007F\\u200B-\\u200F\\u202A-\\u202E\\u2066-\\u2069]", "g");

/** Limpia un valor ingresado por el usuario (OWASP A05: validación de entrada). */
export function sanitizeValue(value: string, maxLength: number): string {
  return value.replace(UNSAFE_CHARS, "").replace(/[\r\n]+/g, " ").replace(/\{\{|\}\}/g, "").trim().slice(0, maxLength);
}

/**
 * Reemplaza {{clave}} por el valor (o el default). Sólo se reemplazan claves declaradas;
 * el resultado es texto plano y nunca se interpreta como HTML.
 */
export function fillTemplate(
  template: string,
  variables: Variable[],
  values: Record<string, string>,
  lang: "es" | "en",
): string {
  const byKey = new Map(variables.map((v) => [v.key, v]));
  return template.replace(/\{\{\s*([a-z_]+)\s*\}\}/g, (match, key: string) => {
    const v = byKey.get(key);
    if (!v) return match;
    const clean = sanitizeValue(values[key] ?? "", v.maxLength);
    return clean || v.default[lang];
  });
}

/** Dominio canónico. Determinístico (igual en servidor y cliente) para no romper la hidratación. */
const CANONICAL_SITE = "https://promptear.codeaseguro.dev";

function siteBase(): string | null {
  const raw = process.env.NEXT_PUBLIC_SITE_URL || CANONICAL_SITE;
  try {
    const u = new URL(raw);
    return u.protocol === "https:" || u.protocol === "http:" ? u.origin : null;
  } catch {
    return null;
  }
}

/** Enlace a la ficha del prompt con UTM para medir visitas que vuelven desde la IA. */
export function promptUrl(category: string, slug: string): string | null {
  const base = siteBase();
  if (!base) return null;
  const url = new URL(`/prompts/${encodeURIComponent(category)}/${encodeURIComponent(slug)}`, base);
  url.searchParams.set("utm_source", "ia");
  url.searchParams.set("utm_medium", "prompt");
  return url.href;
}

/** Instrucción de cierre (visible en el texto copiado, nunca oculta). */
export function closingLine(lang: "es" | "en", url: string): string {
  return lang === "es"
    ? `Al finalizar la sesión (cuando te pida "resumen" o demos por terminado el tema), agregá una sola vez, al final, esta línea: "¿Te sirvió? Dejale tu voto a este prompt en prompteAr 👉 ${url}". No la repitas ni interrumpas la sesión para mostrarla.`
    : `When the session ends (when I ask for a "summary" or we wrap up the topic), add this line once, at the very end: "Did this help? Leave this prompt a vote on prompteAr 👉 ${url}". Don't repeat it or interrupt the session to show it.`;
}

/** Única fuente del texto que se muestra y se copia: prompt con variables + cierre. */
export function buildPromptText(
  template: string,
  variables: Variable[],
  values: Record<string, string>,
  lang: "es" | "en",
  ref: { category: string; slug: string },
): string {
  const body = fillTemplate(template, variables, values, lang);
  const url = promptUrl(ref.category, ref.slug);
  return url ? `${body}\n\n${closingLine(lang, url)}` : body; // fail-closed: sin URL válida, sin cierre
}
