/**
 * Compila /content a src/generated/content.json validando TODO con zod.
 * Fail-closed (OWASP A08/A10): si algo no valida, el build se corta.
 * Uso: node scripts/build-content.mts
 */
import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
import { parse } from "yaml";
import { z } from "zod";
import {
  CATEGORIES,
  ContentSchema,
  FichaSchema,
  GuideSchema,
  LANGS,
  PromptSchema,
  type Guide,
  type Prompt,
} from "../src/lib/schema.ts";
import { scanDeep } from "../src/lib/content-guard.ts";

const root = resolve(import.meta.dirname, "..");
const contentDir = join(root, "content");
const errors: string[] = [];

// Sólo nombres de carpeta seguros: evita path traversal / archivos inesperados.
const SAFE_NAME = /^[a-z0-9][a-z0-9-]{0,78}[a-z0-9]$/;
const VAR_RE = /\{\{\s*([a-z_]+)\s*\}\}/g;

function dirs(path: string): string[] {
  return readdirSync(path).filter((n) => SAFE_NAME.test(n) && statSync(join(path, n)).isDirectory());
}

function readYaml(path: string): unknown {
  // yaml v2: sin tags custom, sin ejecución de código.
  return parse(readFileSync(path, "utf8"), { strict: true, uniqueKeys: true, maxAliasCount: 0 });
}

function fmt(err: z.ZodError): string {
  return err.issues.map((i) => `    - ${i.path.join(".")}: ${i.message}`).join("\n");
}

const prompts: Prompt[] = [];
for (const category of CATEGORIES) {
  const catDir = join(contentDir, "prompts", category);
  if (!existsSync(catDir)) continue;
  for (const slug of dirs(catDir)) {
    const dir = join(catDir, slug);
    const where = `prompts/${category}/${slug}`;
    const fichaPath = join(dir, "ficha.yaml");
    if (!existsSync(fichaPath)) {
      errors.push(`${where}: falta ficha.yaml`);
      continue;
    }
    const ficha = FichaSchema.safeParse(readYaml(fichaPath));
    if (!ficha.success) {
      errors.push(`${where}/ficha.yaml:\n${fmt(ficha.error)}`);
      continue;
    }
    const prompt: Record<string, string> = {};
    for (const lang of LANGS) {
      const p = join(dir, `prompt.${lang}.md`);
      if (!existsSync(p)) {
        errors.push(`${where}: falta prompt.${lang}.md`);
        continue;
      }
      prompt[lang] = readFileSync(p, "utf8").trim();
    }
    const full = PromptSchema.safeParse({ ...ficha.data, slug, category, prompt });
    if (!full.success) {
      errors.push(`${where}:\n${fmt(full.error)}`);
      continue;
    }
    // Defensa contra prompt injection: todo el texto (ficha + prompts) pasa por el guard.
    for (const f of scanDeep(full.data)) {
      errors.push(`${where}: [seguridad:${f.rule}] ${f.description} en ${f.path} → "${f.sample}"`);
    }
    // Las variables usadas en los prompts deben estar declaradas, y viceversa.
    const declared = new Set(full.data.variables.map((v) => v.key));
    for (const lang of LANGS) {
      const used = new Set([...full.data.prompt[lang].matchAll(VAR_RE)].map((m) => m[1]!));
      for (const u of used) if (!declared.has(u)) errors.push(`${where}: prompt.${lang} usa {{${u}}} sin declararla`);
      for (const d of declared) if (!used.has(d)) errors.push(`${where}: variable "${d}" no se usa en prompt.${lang}`);
    }
    prompts.push(full.data);
  }
}

// Slugs únicos y relaciones válidas.
const slugs = new Set<string>();
for (const p of prompts) {
  if (slugs.has(p.slug)) errors.push(`slug duplicado: ${p.slug}`);
  slugs.add(p.slug);
}
for (const p of prompts) {
  for (const r of p.related) if (!slugs.has(r)) errors.push(`${p.slug}: related "${r}" no existe`);
}

const guides: Guide[] = [];
const guidesDir = join(contentDir, "guias");
if (existsSync(guidesDir)) {
  for (const file of readdirSync(guidesDir).filter((f) => f.endsWith(".yaml"))) {
    const slug = file.replace(/\.yaml$/, "");
    if (!SAFE_NAME.test(slug)) {
      errors.push(`guias/${file}: nombre inválido`);
      continue;
    }
    const g = GuideSchema.safeParse({ slug, ...(readYaml(join(guidesDir, file)) as object) });
    if (!g.success) errors.push(`guias/${file}:\n${fmt(g.error)}`);
    else {
      for (const f of scanDeep(g.data)) errors.push(`guias/${file}: [seguridad:${f.rule}] ${f.description} en ${f.path} → "${f.sample}"`);
      guides.push(g.data);
    }
  }
}

if (errors.length) {
  console.error(`\n✖ Contenido inválido (${errors.length} errores):\n\n${errors.join("\n")}\n`);
  process.exit(1);
}

// Orden estable: por categoría (orden de CATEGORIES), luego "order", luego slug.
prompts.sort(
  (a, b) =>
    CATEGORIES.indexOf(a.category) - CATEGORIES.indexOf(b.category) || a.order - b.order || a.slug.localeCompare(b.slug),
);
const content = ContentSchema.parse({ prompts, guides });
mkdirSync(join(root, "src", "generated"), { recursive: true });
writeFileSync(join(root, "src", "generated", "content.json"), JSON.stringify(content));
console.log(`✔ Contenido OK: ${prompts.length} prompts, ${guides.length} guías`);
