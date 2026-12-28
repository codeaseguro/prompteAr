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
