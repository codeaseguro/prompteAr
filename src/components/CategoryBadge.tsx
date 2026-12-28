import { CATEGORY_META } from "@/lib/categories";
import type { Category } from "@/lib/schema";

export function CategoryBadge({ category }: { category: Category }) {
  const m = CATEGORY_META[category];
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-neutral-900 shadow-sm backdrop-blur">
      <span className={`size-2 rounded-full ${m.bg}`} />
      {m.short}
    </span>
  );
}

export function NewBadge() {
  return <span className="rounded-full bg-violet-200 px-3 py-1 text-xs font-semibold text-violet-950 shadow-sm">Nuevo</span>;
}
