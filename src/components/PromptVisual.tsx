import type { GalleryItem } from "@/lib/content";
import { BRUTAL_FRAME, paletteFor } from "@/lib/visual";

/** Ventana de terminal estilo brutalista: blanca, borde negro, tipografía mono. */
export function PromptTerminal({ slug, lines, large = false }: { slug: string; lines: string[]; large?: boolean }) {
  return (
    <div
      aria-hidden
      className={`w-full rounded-xl border-2 border-neutral-950 bg-white font-mono text-neutral-950 ${large ? "text-[11px] sm:text-sm" : "text-[11px]"}`}
    >
      <div className="flex gap-1.5 border-b-2 border-neutral-950 px-3 py-2">
        <span className="size-2.5 rounded-full border-2 border-neutral-950 bg-rose-400" />
        <span className="size-2.5 rounded-full border-2 border-neutral-950 bg-amber-300" />
        <span className="size-2.5 rounded-full border-2 border-neutral-950 bg-emerald-400" />
      </div>
      <div className="space-y-1 px-3 py-3 leading-relaxed">
        <p className="truncate font-bold">$ prompt --{slug}</p>
        {lines.slice(0, large ? 6 : 2).map((l, i) => (
          <p key={i} className="truncate text-neutral-600">{l}</p>
        ))}
        <p className="inline-block h-3.5 w-2 animate-pulse bg-neutral-950 align-middle" />
      </div>
    </div>
  );
}

type Props = Pick<GalleryItem, "slug" | "category" | "variant" | "preview"> & { large?: boolean };

/** Vista previa grande (página del prompt): bloque de color sólido + terminal. */
export function PromptVisual({ slug, category, variant, preview, large = false }: Props) {
  const { tile } = paletteFor(category, variant);
  return (
    <div aria-hidden className={`absolute inset-0 flex items-center justify-center px-[8%] pb-[8%] pt-[18%] ${tile}`}>
      <PromptTerminal slug={slug} lines={preview.lines} large={large} />
    </div>
  );
}

export { BRUTAL_FRAME };
