import { redirect } from "next/navigation";
import { galleryQuery, parseGalleryParams } from "@/lib/gallery-params";

// La galería vive en "/". Se conservan sólo los filtros válidos.
export default async function PromptsPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  redirect(`/${galleryQuery(parseGalleryParams(await searchParams))}`);
}
