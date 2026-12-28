"use client";

import { sharePath } from "@/lib/actions";
import { track } from "@/lib/analytics";
import { useFavorites } from "@/lib/storage";
import { toast } from "@/lib/toast";
import { BookmarkIcon, ShareIcon } from "./icons";

const pill = "inline-flex h-10 items-center gap-2 rounded-full border border-border px-4 text-sm font-medium transition hover:bg-surface-2";

export function FavoriteButton({ slug, category }: { slug: string; category: string }) {
  const { isFavorite, toggle } = useFavorites();
  const active = isFavorite(slug);
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={() => {
        toggle(slug);
        track("guardar", { slug, categoria: category, accion: active ? "quitar" : "agregar" });
        toast(active ? "Quitado de guardados" : "Guardado");
      }}
      className={`${pill} ${active ? "border-fg bg-fg text-bg hover:bg-fg" : ""}`}
    >
      <BookmarkIcon filled={active} width={16} height={16} />
      {active ? "Guardado" : "Guardar"}
    </button>
  );
}

export function ShareButton({ path, title, slug, category }: { path: string; title: string; slug: string; category: string }) {
  return (
    <button type="button" onClick={async () => {
        const metodo = await sharePath(path, title);
        if (metodo) track("compartir", { slug, categoria: category, metodo });
      }} className={pill}>
      <ShareIcon width={16} height={16} />
      Compartir
    </button>
  );
}
