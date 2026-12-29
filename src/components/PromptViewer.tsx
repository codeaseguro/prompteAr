"use client";

import { useId, useMemo, useRef, useState } from "react";
import type { Lang, Variable } from "@/lib/schema";
import { useStoredPromptLang } from "@/lib/storage";
import { buildPromptText } from "@/lib/template";
import { toast } from "@/lib/toast";
import { track } from "@/lib/analytics";

interface Props {
  prompt: Record<Lang, string>;
  variables: Variable[];
  /** Idioma pedido por ?lang (ya validado en el servidor) o null. */
  initialLang: Lang | null;
  slug: string;
  category: string;
}

const LANG_LABEL: Record<Lang, string> = { es: "Español", en: "English" };

export function PromptViewer({ prompt, variables, initialLang, slug, category }: Props) {
  const { stored, setStored } = useStoredPromptLang();
  const [override, setOverride] = useState<Lang | null>(initialLang);
  const lang: Lang = override ?? stored ?? "es";

  // INVARIANTE DE SEGURIDAD: los valores de las variables sólo salen de lo que el usuario
  // escribe en esta pantalla. Nunca se leen de la URL ni de otra fuente: si un enlace pudiera
  // precargarlos, un atacante podría inyectar instrucciones en el prompt que copia la víctima.
  const [values, setValues] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");
  const preRef = useRef<HTMLPreElement>(null);
  const baseId = useId();

  const text = useMemo(
    () => buildPromptText(prompt[lang], variables, values, lang, { category, slug }),
    [prompt, lang, variables, values, category, slug],
  );

  function chooseLang(l: Lang) {
    setOverride(l);
    setStored(l);
    setStatus("idle");
    track("idioma", { idioma: l });
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("copied");
      toast(`Prompt copiado (${lang.toUpperCase()})`);
      track("copiar", { slug, categoria: category, idioma: lang, origen: "detalle" });
    } catch {
      // Fallback: seleccionar el texto para que el usuario copie manualmente.
      const sel = window.getSelection();
      if (preRef.current && sel) {
        const range = document.createRange();
        range.selectNodeContents(preRef.current);
        sel.removeAllRanges();
        sel.addRange(range);
      }
      setStatus("error");
    }
    window.setTimeout(() => setStatus("idle"), 2500);
  }

  return (
    <div className="overflow-hidden rounded-[28px] border border-border bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3">
        <div role="radiogroup" aria-label="Idioma del prompt" className="inline-flex rounded-full bg-surface-2 p-1 text-sm">
          {(["es", "en"] as const).map((l) => (
            <button
              key={l}
              type="button"
              role="radio"
              aria-checked={lang === l}
              onClick={() => chooseLang(l)}
              className={`rounded-full px-3 py-1.5 font-medium transition-colors ${
                lang === l ? "bg-surface text-fg shadow-sm" : "text-muted hover:text-fg"
              }`}
            >
              <span aria-hidden className="mr-1.5 font-mono text-xs uppercase">{l}</span>
              {LANG_LABEL[l]}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={copy}
          className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-fg px-5 text-sm font-semibold text-bg hover:opacity-90 sm:h-10 sm:w-auto"
        >
          {status === "copied" ? "¡Copiado!" : status === "error" ? "Seleccionado: usá Ctrl/⌘+C" : "Copiar prompt"}
        </button>
      </div>

      {variables.length > 0 && (
        <fieldset className="grid gap-3 border-b border-border px-4 py-4 sm:grid-cols-2">
          <legend className="sr-only">Personalizar variables</legend>
          {variables.map((v) => {
            const id = `${baseId}-${v.key}`;
            return (
              <label key={v.key} htmlFor={id} className="flex flex-col gap-1 text-sm">
                <span className="font-medium">{v.label[lang]}</span>
                <input
                  id={id}
                  type="text"
                  inputMode="text"
                  autoComplete="off"
                  spellCheck={false}
                  maxLength={v.maxLength}
                  placeholder={v.default[lang]}
                  value={values[v.key] ?? ""}
                  onChange={(e) => setValues((prev) => ({ ...prev, [v.key]: e.target.value }))}
                  className="rounded-lg border border-border bg-bg px-3 py-2 placeholder:text-muted/70"
                />
              </label>
            );
          })}
        </fieldset>
      )}

      {/* Texto plano: React escapa todo, nunca se interpreta como HTML (OWASP A05). */}
      <pre
        ref={preRef}
        lang={lang}
        tabIndex={0}
        aria-label="Texto del prompt"
        className="max-h-[28rem] overflow-auto whitespace-pre-wrap break-words bg-code-bg p-4 font-mono text-[12.5px] leading-relaxed text-code-fg sm:max-h-[32rem] sm:p-5 sm:text-[13px]"
      >
        {text}
      </pre>
      <p aria-live="polite" className="sr-only">
        {status === "copied" ? "Prompt copiado al portapapeles" : ""}
      </p>
    </div>
  );
}
