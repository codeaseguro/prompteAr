import { CATEGORY_META } from "@/lib/categories";
import type { Category } from "@/lib/schema";

export function CategoryBadge({ category }: { category: Category }) {
  const m = CATEGORY_META[category];
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-neutral-950 bg-white px-2.5 py-0.5 text-[11px] font-black uppercase tracking-wide text-neutral-950">
      <span className={`size-2 rounded-full border border-neutral-950 ${m.bg}`} />
      {m.short}
    </span>
  );
}

export function NewBadge() {
  return <span className="rounded-full border-2 border-neutral-950 bg-neutral-950 px-2.5 py-0.5 text-[11px] font-black uppercase tracking-wide text-lime-300">Nuevo</span>;
}
