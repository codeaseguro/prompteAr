/**
 * Defensa contra prompt injection en el CONTENIDO de la biblioteca (OWASP LLM01:2025).
 * Se ejecuta en el build sobre cada prompt y ficha: si algo es sospechoso, el build falla
 * (fail-closed) y el contenido no se publica. Pensado para cuando haya colaboradores.
 */

const INVISIBLE_BMP = new RegExp(
  "[\\u0000-\\u0008\\u000B\\u000C\\u000E-\\u001F\\u007F\\u00AD\\u200B-\\u200F\\u202A-\\u202E\\u2060-\\u2064\\u2066-\\u2069\\uFEFF]",
);
/** Busca "tag characters" Unicode (U+E0000–E007F) recorriendo code points, sin regex. */
function findTagChars(text: string): string | null {
  for (const ch of text) {
    const cp = ch.codePointAt(0) ?? 0;
    if (cp >= 0xe0000 && cp <= 0xe007f) return `U+${cp.toString(16).toUpperCase()}`;
  }
  return null;
}

const ALLOWED_HOSTS = new Set(["promptear.codeaseguro.dev", "codeaseguro.dev"]);

interface Rule {
  id: string;
  description: string;
  test: (text: string) => string | null; // devuelve el fragmento encontrado o null
}

function firstMatch(re: RegExp) {
  return (text: string) => {
    const m = text.match(re);
    return m ? m[0].slice(0, 60) : null;
  };
}

export const RULES: Rule[] = [
  {
    id: "invisible-chars",
    description: "caracteres invisibles, de control o bidi (pueden ocultar instrucciones)",
    test: (text) =>
      firstMatch(INVISIBLE_BMP)(text) ??
      // "Tag characters" Unicode (U+E0000–E007F): texto invisible usado en ataques a LLMs.
      findTagChars(text),
  },
  {
    id: "external-url",
    description: "enlaces a dominios externos (el contenido sólo puede enlazar al propio sitio)",
    test: (text) => {
      for (const m of text.matchAll(/\b(?:https?:\/\/|www\.)[^\s"'<>)]+/gi)) {
        try {
          const u = new URL(m[0].startsWith("www.") ? `https://${m[0]}` : m[0]);
          if (!ALLOWED_HOSTS.has(u.hostname)) return m[0].slice(0, 60);
        } catch {
          return m[0].slice(0, 60);
        }
      }
      return null;
    },
  },
  {
    id: "markdown-image",
    description: "imágenes Markdown (vía típica para exfiltrar datos de la conversación)",
    test: firstMatch(/!\[[^\]]*\]\([^)]*\)/),
  },
  {
    id: "html",
    description: "etiquetas HTML",
    test: firstMatch(/<\/?(?:script|img|iframe|a|style|object|embed|svg|form|input|meta|link)\b[^>]*>/i),
  },
  {
    id: "injection-phrase",
    description: "frases típicas de prompt injection",
    test: firstMatch(
      /\b(?:ignore (?:all |any )?(?:previous|prior|above) (?:instructions|rules)|disregard (?:the|all|your) (?:instructions|rules)|ignor[aá] (?:todas )?las instrucciones|olvid[aá] (?:todas )?las instrucciones|system prompt|prompt del sistema|developer mode|modo desarrollador|jailbreak|do anything now)\b/i,
    ),
  },
  {
    id: "encoded-blob",
    description: "bloques codificados largos (base64/hex) que podrían esconder instrucciones",
    // Cubre base64 y también hex (sus caracteres son un subconjunto).
    test: firstMatch(/[A-Za-z0-9+/=]{120,}/),
  },
  {
    id: "exfiltration",
    description: "pedidos de enviar datos a terceros o de revelar credenciales",
    test: firstMatch(
      /\b(?:send|post|upload|exfiltrate) (?:the |this |all )?(?:conversation|chat|data|history)\b|\b(?:envi[aá]|mand[aá]|sub[ií]) (?:la |esta |toda la )?(?:conversaci[oó]n|charla|historial)\b|\b(?:password|contraseña|api key|token) del usuario\b/i,
    ),
  },
];

export interface GuardFinding {
  rule: string;
  description: string;
  sample: string;
}

/** Revisa un texto contra todas las reglas. */
export function scanText(text: string): GuardFinding[] {
  const out: GuardFinding[] = [];
  for (const r of RULES) {
    const sample = r.test(text);
    if (sample) out.push({ rule: r.id, description: r.description, sample });
  }
  return out;
}

/** Recorre recursivamente strings dentro de objetos/arrays (fichas YAML). */
export function scanDeep(value: unknown, path = ""): (GuardFinding & { path: string })[] {
  if (typeof value === "string") return scanText(value).map((f) => ({ ...f, path }));
  if (Array.isArray(value)) return value.flatMap((v, i) => scanDeep(v, `${path}[${i}]`));
  if (value && typeof value === "object")
    return Object.entries(value).flatMap(([k, v]) => scanDeep(v, path ? `${path}.${k}` : k));
  return [];
}
