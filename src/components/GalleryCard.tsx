import Link from "next/link";
import { LEVEL_LABEL } from "@/lib/categories";
import type { GalleryItem } from "@/lib/content";
import { BRUTAL_FRAME, paletteFor } from "@/lib/visual";
import { CardActions } from "./CardActions";
import { CategoryBadge, NewBadge } from "./CategoryBadge";

/**
 * Tarjeta neo-brutalista: color sólido, borde negro grueso y sombra dura que se
 * "levanta" al pasar el mouse y se "hunde" al hacer clic.
 */
export function GalleryCard({ item }: { item: GalleryItem }) {
  const { tile } = paletteFor(item.category, item.variant);
  return (
    <article
      className={`group relative flex min-h-[210px] flex-col gap-4 rounded-2xl p-5 sm:min-h-[250px] sm:gap-5 text-neutral-950 transition-[transform,box-shadow] duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[9px_9px_0_0_#0a0a0a] active:translate-x-1 active:translate-y-1 active:shadow-[2px_2px_0_0_#0a0a0a] dark:hover:shadow-[9px_9px_0_0_#f5f5f4] dark:active:shadow-[2px_2px_0_0_#f5f5f4] ${BRUTAL_FRAME} ${tile}`}
    >
      <div className="pointer-events-none flex min-h-9 flex-wrap items-start gap-1.5 pr-32">
        <CategoryBadge category={item.category} />
        {item.isNew && <NewBadge />}
      </div>

      <div className="min-w-0">
        <p className="mb-2 truncate font-mono text-xs font-bold opacity-70">$ prompt --{item.slug}</p>
        <h3 className="text-2xl font-black leading-[1.05] tracking-tight sm:text-[26px]">{item.title}</h3>
      </div>

      <div className="mt-auto flex items-center justify-between gap-3 border-t-[3px] border-dashed border-neutral-950 pt-3 font-mono text-[11px] font-bold uppercase tracking-wide">
        <span>{LEVEL_LABEL[item.level]} · {item.duration}</span>
        <span className="rounded-md border-2 border-neutral-950 bg-white px-1.5 py-0.5">ES/EN</span>
      </div>

      {/* Toda la tarjeta es el enlace; las acciones quedan por encima (z-20). */}
      <Link
        href={`/prompts/${item.category}/${item.slug}`}
        aria-label={item.title}
        className="absolute inset-0 z-[5] rounded-2xl focus-visible:outline-offset-4"
      />

      <div className="absolute right-3 top-3 z-20">
        <CardActions item={item} />
      </div>
    </article>
  );
}
