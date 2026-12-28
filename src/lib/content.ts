import raw from "@/generated/content.json";
import type { Category, Content, Guide, Prompt } from "./schema";
import { fillTemplate } from "./template";

// El JSON ya fue validado con zod en scripts/build-content.ts (fail-closed).
const content = raw as Content;

export function getAllPrompts(): Prompt[] {
  return content.prompts;
}

export function getPromptsByCategory(category: Category): Prompt[] {
  return content.prompts.filter((p) => p.category === category);
}

export function getPrompt(category: string, slug: string): Prompt | undefined {
  return content.prompts.find((p) => p.category === category && p.slug === slug);
}

export function getPromptsBySlugs(slugs: string[]): Prompt[] {
  return slugs.map((s) => content.prompts.find((p) => p.slug === s)).filter((p): p is Prompt => !!p);
}

export function getAllGuides(): Guide[] {
  return content.guides;
}

export function getGuide(slug: string): Guide | undefined {
  return content.guides.find((g) => g.slug === slug);
}

const NEW_DAYS = 21;
const DAY_MS = 86_400_000;

/** Datos que necesita una tarjeta de la galería (incluye el prompt para el botón Copiar). */
export interface GalleryItem {
  slug: string;
  category: Category;
  title: string;
  summary: string;
  level: Prompt["level"];
  type: Prompt["type"];
  tags: string[];
  duration: string;
  added: string;
  isNew: boolean;
  /** Posición en el orden "destacados". */
  rank: number;
  /** Variante de color dentro de su categoría (se alternan). */
  variant: number;
  prompt: Prompt["prompt"];
  variables: Prompt["variables"];
  preview: { chat: Prompt["example"]; lines: string[] };
}

export function toGalleryItem(p: Prompt, rank = 0, now = Date.now()): GalleryItem {
  const variant = Math.max(0, getPromptsByCategory(p.category).findIndex((x) => x.slug === p.slug));
  const { slug, category, title, summary, level, type, tags, duration, added, prompt, variables } = p;
  const age = now - Date.parse(`${added}T00:00:00Z`);
  return {
    slug,
    category,
    title,
    summary,
    level,
    type,
    tags,
    duration,
    added,
    isNew: age >= 0 && age < NEW_DAYS * DAY_MS,
    rank,
    variant,
    prompt,
    variables,
    preview: {
      chat: p.example.slice(0, 2),
      lines: fillTemplate(prompt.es, variables, {}, "es")
        .split("\n")
        .map((l) => l.trim())
        .filter(Boolean)
        .slice(0, 6),
    },
  };
}

/** Orden "destacados": agrupado por categoría (orden de CATEGORIES) y, dentro, como en /content. */
export function getGalleryItems(now = Date.now()): GalleryItem[] {
  return content.prompts.map((p, i) => toGalleryItem(p, i, now));
}
