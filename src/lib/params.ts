import type { z } from "zod";

const CONTROL_CHARS = new RegExp("[\\u0000-\\u001F\\u007F]", "g");

type SP = Record<string, string | string[] | undefined>;

/** Valida un query param contra una allowlist; cualquier otra cosa → null (OWASP A05). */
export function pick<T>(sp: SP, key: string, schema: z.ZodType<T>): T | null {
  const v = sp[key];
  const r = schema.safeParse(Array.isArray(v) ? v[0] : v);
  return r.success ? r.data : null;
}

export function pickText(sp: SP, key: string, max: number): string {
  const v = sp[key];
  const s = Array.isArray(v) ? v[0] : v;
  return typeof s === "string" ? s.replace(CONTROL_CHARS, "").slice(0, max) : "";
}
