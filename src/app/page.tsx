import { Gallery } from "@/components/Gallery";
import { getGalleryItems } from "@/lib/content";
import { galleryQuery, parseGalleryParams } from "@/lib/gallery-params";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export default async function Home({ searchParams }: { searchParams: SearchParams }) {
  const initial = parseGalleryParams(await searchParams);
  const items = getGalleryItems();
  return (
    <div className="mx-auto max-w-[1800px]">
      <h1 className="sr-only">Prompts para aprender programación, arquitectura, ciberseguridad y DevOps</h1>
      <Gallery key={galleryQuery(initial)} items={items} initial={initial} />
    </div>
  );
}
