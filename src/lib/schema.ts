import { z } from "zod";

/** Listas permitidas (allowlists) usadas tanto en el build como al validar query params. */
export const CATEGORIES = ["logica", "programacion", "arquitectura", "ciberseguridad", "devops-datos"] as const;
export const LEVELS = ["principiante", "intermedio", "avanzado"] as const;
export const TYPES = [
  "tutor",
  "ejercicios",
  "code-review",
  "entrevista",
  "proyecto",
  "ctf",
  "explicador",
] as const;
export const LANGS = ["es", "en"] as const;

export const CategorySchema = z.enum(CATEGORIES);
export const LevelSchema = z.enum(LEVELS);
export const TypeSchema = z.enum(TYPES);
export const LangSchema = z.enum(LANGS);

export type Category = z.infer<typeof CategorySchema>;
export type Level = z.infer<typeof LevelSchema>;
export type PromptType = z.infer<typeof TypeSchema>;
export type Lang = z.infer<typeof LangSchema>;

const slug = z.string().max(80).regex(/^[a-z0-9][a-z0-9-]*[a-z0-9]$/, "slug inválido");
const text = (max: number) => z.string().trim().min(1).max(max);

export const VariableSchema = z.strictObject({
  key: z.string().regex(/^[a-z_]{2,30}$/),
  label: z.strictObject({ es: text(60), en: text(60) }),
  default: z.strictObject({ es: text(120), en: text(120) }),
  maxLength: z.number().int().min(1).max(200).default(80),
});

export const FichaSchema = z.strictObject({
  title: text(90),
  summary: text(220),
  level: LevelSchema,
  type: TypeSchema,
  tags: z.array(z.string().regex(/^[a-z0-9-]{2,30}$/)).min(1).max(8),
  duration: text(30),
  /** Fecha de alta (ISO, YYYY-MM-DD): badge "Nuevo" y orden por recientes. */
  added: z.iso.date(),
  /** Posición dentro de la categoría (recorrido sugerido). Menor = primero. */
  order: z.number().int().min(1).max(999).default(999),
  related: z.array(slug).max(4).default([]),
  learn: z.array(text(200)).min(2).max(8),
  howTo: z.array(text(240)).min(2).max(8),
  example: z
    .array(z.strictObject({ role: z.enum(["tu", "ia"]), text: text(600) }))
    .min(1)
    .max(8),
  customize: z.array(text(240)).min(1).max(8),
  variables: z.array(VariableSchema).max(6).default([]),
});

export const PromptSchema = FichaSchema.extend({
  slug,
  category: CategorySchema,
  prompt: z.strictObject({ es: text(8000), en: text(8000) }),
});

export const GuideSchema = z.strictObject({
  slug,
  title: text(90),
  summary: text(220),
  sections: z
    .array(
      z.strictObject({
        heading: text(90),
        paragraphs: z.array(text(900)).default([]),
        bullets: z.array(text(300)).default([]),
      }),
    )
    .min(1),
});

export type Variable = z.infer<typeof VariableSchema>;
export type Prompt = z.infer<typeof PromptSchema>;
export type Guide = z.infer<typeof GuideSchema>;

export const ContentSchema = z.strictObject({
  prompts: z.array(PromptSchema),
  guides: z.array(GuideSchema),
});
export type Content = z.infer<typeof ContentSchema>;
