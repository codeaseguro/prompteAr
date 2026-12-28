import type { GalleryItem } from "@/lib/content";
import { paletteFor } from "@/lib/visual";

type Props = Pick<GalleryItem, "slug" | "category" | "variant" | "preview"> & { large?: boolean };

/** Vista previa de cada prompt: degradado de la categoría + ventana de terminal (sólo CSS). */
export function PromptVisual({ slug, category, variant, preview, large = false }: Props) {
  const palette = paletteFor(category, variant);
  return (
    <div aria-hidden className={`absolute inset-0 overflow-hidden ${palette.tile}`}>
      <div className={`flex h-full items-center justify-center px-[8%] ${large ? "pb-[8%] pt-[18%]" : "pb-[18%] pt-[16%]"}`}>
        <div className={`w-full rounded-xl border font-mono shadow-2xl shadow-black/30 backdrop-blur-sm ${palette.panel} ${large ? "text-[11px] sm:text-sm" : "text-[11px]"}`}>
          <div className="flex gap-1.5 border-b border-white/15 px-3 py-2">
            <span className="size-2.5 rounded-full bg-white/50" />
            <span className="size-2.5 rounded-full bg-white/35" />
            <span className="size-2.5 rounded-full bg-white/20" />
          </div>
          <div className="space-y-1 px-3 py-3 leading-relaxed">
            <p className="truncate">
              <span className={palette.soft}>$</span> prompt --{slug}
            </p>
            {preview.lines.slice(0, large ? 6 : 3).map((l, i) => (
              <p key={i} className={`truncate ${i === 0 ? "" : palette.soft}`}>{l}</p>
            ))}
            <p className="inline-block h-3.5 w-2 animate-pulse bg-white/80 align-middle" />
          </div>
        </div>
      </div>
    </div>
  );
}
