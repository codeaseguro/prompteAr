import { z } from "zod";
import { CategorySchema, LevelSchema, TypeSchema, type Category, type Level, type PromptType } from "./schema";
import { pick, pickText } from "./params";

export const SORTS = ["destacados", "recientes", "az", "nivel-asc", "nivel-desc"] as const;
export const SortSchema = z.enum(SORTS);
export type Sort = z.infer<typeof SortSchema>;

export const SORT_LABEL: Record<Sort, string> = {
  destacados: "Destacados",
  recientes: "Más nuevos",
  az: "A – Z",
  "nivel-asc": "Nivel: fácil → difícil",
  "nivel-desc": "Nivel: difícil → fácil",
};

export interface GalleryFilters {
  q: string;
  category: Category | null;
  level: Level | null;
  type: PromptType | null;
  sort: Sort;
  saved: boolean;
}

type SP = Record<string, string | string[] | undefined>;

/** Lee y valida los query params de la galería contra allowlists (OWASP A05). */
export function parseGalleryParams(sp: SP, overrides: Partial<GalleryFilters> = {}): GalleryFilters {
  return {
    q: pickText(sp, "q", 80),
    category: pick(sp, "categoria", CategorySchema),
    level: pick(sp, "nivel", LevelSchema),
    type: pick(sp, "tipo", TypeSchema),
    sort: pick(sp, "orden", SortSchema) ?? "destacados",
    saved: pick(sp, "guardados", z.literal("1")) === "1",
    ...overrides,
  };
}

export function galleryQuery(f: GalleryFilters): string {
  const p = new URLSearchParams();
  if (f.q) p.set("q", f.q);
  if (f.category) p.set("categoria", f.category);
  if (f.level) p.set("nivel", f.level);
  if (f.type) p.set("tipo", f.type);
  if (f.sort !== "destacados") p.set("orden", f.sort);
  if (f.saved) p.set("guardados", "1");
  const s = p.toString();
  return s ? `?${s}` : "";
}
