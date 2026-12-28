import Link from "next/link";
import { LEVEL_LABEL } from "@/lib/categories";
import type { GalleryItem } from "@/lib/content";
import { CardActions } from "./CardActions";
import { CategoryBadge, NewBadge } from "./CategoryBadge";
import { PromptVisual } from "./PromptVisual";

export function GalleryCard({ item }: { item: GalleryItem }) {
  return (
    <article className="group relative aspect-[5/4] overflow-hidden rounded-[28px] bg-surface-2 ring-1 ring-black/5 transition duration-300 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-black/20 dark:ring-white/5">
      <div className="absolute inset-0 transition duration-500 group-hover:scale-[1.03]">
        <PromptVisual {...item} />
      </div>

      {/* Degradado inferior para legibilidad del título sobre cualquier paleta */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-t from-black/75 via-black/35 to-transparent" />

      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-2 p-4">
        <div className="flex flex-wrap gap-1.5">
          <CategoryBadge category={item.category} />
          {item.isNew && <NewBadge />}
        </div>
      </div>

      {/* Toda la tarjeta es el enlace; las acciones quedan por encima (z-20). */}
      <Link
        href={`/prompts/${item.category}/${item.slug}`}
        aria-label={item.title}
        className="absolute inset-0 z-[5] rounded-[28px] focus-visible:outline-offset-[-3px]"
      />

      <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-10 flex items-end justify-between gap-3 p-4">
        <div className="min-w-0">
          <h3 className="text-[17px] font-semibold leading-tight tracking-tight text-white">{item.title}</h3>
          <p className="mt-1 text-xs text-white/70">
            {LEVEL_LABEL[item.level]} · {item.duration} · ES/EN
          </p>
        </div>
      </div>

      {/* Acciones: visibles siempre en táctil, al hover/focus en desktop */}
      <div className="absolute right-3 top-3 z-20 transition-opacity duration-200 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-within:opacity-100">
        <CardActions item={item} />
      </div>
    </article>
  );
}
