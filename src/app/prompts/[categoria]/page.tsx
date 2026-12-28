import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Gallery } from "@/components/Gallery";
import { CATEGORY_META } from "@/lib/categories";
import { getGalleryItems } from "@/lib/content";
import { galleryQuery, parseGalleryParams } from "@/lib/gallery-params";
import { CategorySchema } from "@/lib/schema";

type Params = Promise<{ categoria: string }>;
type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const c = CategorySchema.safeParse((await params).categoria);
  if (!c.success) return {};
  const m = CATEGORY_META[c.data];
  return { title: `Prompts de ${m.name}`, description: m.description };
}

/** Misma galería, pre-filtrada por categoría (URL indexable por categoría). */
export default async function CategoryPage({ params, searchParams }: { params: Params; searchParams: SearchParams }) {
  const c = CategorySchema.safeParse((await params).categoria);
  if (!c.success) notFound();
  const initial = parseGalleryParams(await searchParams, { category: c.data });
  return (
    <div className="mx-auto max-w-[1800px]">
      <h1 className="sr-only">Prompts de {CATEGORY_META[c.data].name}</h1>
      <Gallery key={galleryQuery(initial)} items={getGalleryItems()} initial={initial} />
    </div>
  );
}
