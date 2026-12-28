"use client";

import { track } from "@/lib/analytics";
import { useVote, type Vote } from "@/lib/storage";
import { toast } from "@/lib/toast";

interface Props {
  slug: string;
  category: string;
  /** El visitante llegó desde el enlace de cierre que deja la IA (?utm_source=ia). */
  fromAI: boolean;
  /** Versión destacada (arriba de la ficha al llegar desde la IA). */
  highlight?: boolean;
}

export function VoteCard({ slug, category, fromAI, highlight = false }: Props) {
  const { current, vote } = useVote(slug);

  function cast(v: Vote) {
    if (current) return; // un voto por navegador
    vote(v);
    track("votar", { slug, categoria: category, voto: v, desde_ia: fromAI });
    toast(v === "si" ? "¡Gracias por tu voto! 💙" : "Gracias, nos ayuda a mejorarlo");
  }

  return (
    <section
      aria-labelledby={`voto-${slug}`}
      className={`flex flex-wrap items-center justify-between gap-3 rounded-[28px] border px-5 py-4 ${
        highlight ? "border-sky-300/60 bg-sky-300/10" : "border-border bg-surface"
      }`}
    >
      <div>
        <h2 id={`voto-${slug}`} className="font-semibold">
          {highlight ? "¡Volviste desde tu IA! ¿Te sirvió este prompt?" : "¿Te sirvió este prompt?"}
        </h2>
        <p className="text-sm text-muted">
          {current
            ? current === "si"
              ? "Votaste que te sirvió. ¡Gracias!"
              : "Votaste que no te sirvió. Gracias por avisarnos."
            : "Tu voto es anónimo y nos ayuda a mejorar los prompts."}
        </p>
      </div>
      <div className="flex gap-2" role="group" aria-label="Votar">
        {(
          [
            ["si", "👍", "Sí"],
            ["no", "👎", "No"],
          ] as const
        ).map(([v, icon, label]) => (
          <button
            key={v}
            type="button"
            onClick={() => cast(v)}
            disabled={!!current}
            aria-pressed={current === v}
            className={`inline-flex h-10 items-center gap-2 rounded-full border px-4 text-sm font-medium transition ${
              current === v
                ? "border-fg bg-fg text-bg"
                : current
                  ? "border-border text-muted opacity-50"
                  : "border-border hover:bg-surface-2"
            } disabled:cursor-default`}
          >
            <span aria-hidden>{icon}</span>
            {label}
          </button>
        ))}
      </div>
    </section>
  );
}
