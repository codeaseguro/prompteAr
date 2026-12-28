"use client";

import { useState } from "react";
import { copyPrompt, sharePath } from "@/lib/actions";
import { track } from "@/lib/analytics";
import type { GalleryItem } from "@/lib/content";
import { useFavorites, useStoredPromptLang } from "@/lib/storage";
import { toast } from "@/lib/toast";
import { BookmarkIcon, CheckIcon, CopyIcon, ShareIcon } from "./icons";

const btn =
  "grid size-9 place-items-center rounded-full bg-black/45 text-white backdrop-blur-md transition hover:bg-black/70 focus-visible:bg-black/70";

export function CardActions({ item }: { item: GalleryItem }) {
  const { isFavorite, toggle } = useFavorites();
  const { stored } = useStoredPromptLang();
  const [copied, setCopied] = useState(false);
  const fav = isFavorite(item.slug);
  const lang = stored ?? "es";
  const path = `/prompts/${item.category}/${item.slug}`;

  return (
    <div className="flex gap-1.5">
      <button
        type="button"
        className={btn}
        aria-label={`Copiar prompt en ${lang === "es" ? "español" : "inglés"}`}
        title={`Copiar (${lang.toUpperCase()})`}
        onClick={async () => {
          if (await copyPrompt(item.prompt, item.variables, lang, { category: item.category, slug: item.slug })) {
            track("copiar", { slug: item.slug, categoria: item.category, idioma: lang, origen: "tarjeta" });
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1600);
          }
        }}
      >
        {copied ? <CheckIcon /> : <CopyIcon />}
      </button>
      <button
        type="button"
        className={btn}
        aria-pressed={fav}
        aria-label={fav ? "Quitar de guardados" : "Guardar"}
        title={fav ? "Quitar de guardados" : "Guardar"}
        onClick={() => {
          toggle(item.slug);
          track("guardar", { slug: item.slug, categoria: item.category, accion: fav ? "quitar" : "agregar" });
          toast(fav ? "Quitado de guardados" : "Guardado");
        }}
      >
        <BookmarkIcon filled={fav} />
      </button>
      <button type="button" className={btn} aria-label="Compartir" title="Compartir" onClick={async () => {
          const metodo = await sharePath(path, item.title);
          if (metodo) track("compartir", { slug: item.slug, categoria: item.category, metodo });
        }}>
        <ShareIcon />
      </button>
    </div>
  );
}
