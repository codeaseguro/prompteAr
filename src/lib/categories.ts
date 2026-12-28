import type { Category, Level, PromptType } from "./schema";

export interface CategoryMeta {
  slug: Category;
  name: string;
  short: string;
  description: string;
  /** Clases Tailwind estáticas (no se pueden construir dinámicamente). */
  text: string;
  bg: string;
  border: string;
}

export const CATEGORY_META: Record<Category, CategoryMeta> = {
  logica: {
    slug: "logica",
    name: "Lógica de programación",
    short: "Lógica",
    description: "Pensar como programador antes de escribir código: descomponer problemas, pseudocódigo, diagramas de flujo y pruebas de escritorio.",
    text: "text-cat-logica",
    bg: "bg-cat-logica",
    border: "border-cat-logica",
  },
  programacion: {
    slug: "programacion",
    name: "Programación",
    short: "Código",
    description: "Fundamentos, algoritmos, debugging y buenas prácticas con un tutor que no te da la respuesta servida.",
    text: "text-cat-programacion",
    bg: "bg-cat-programacion",
    border: "border-cat-programacion",
  },
  arquitectura: {
    slug: "arquitectura",
    name: "Arquitectura de software",
    short: "Arquitectura",
    description: "System design, patrones, DDD y decisiones de arquitectura con trade-offs explícitos.",
    text: "text-cat-arquitectura",
    bg: "bg-cat-arquitectura",
    border: "border-cat-arquitectura",
  },
  ciberseguridad: {
    slug: "ciberseguridad",
    name: "Ciberseguridad",
    short: "Seguridad",
    description: "OWASP, threat modeling, secure coding y CTFs guiados. Siempre en laboratorios propios y con ética.",
    text: "text-cat-ciberseguridad",
    bg: "bg-cat-ciberseguridad",
    border: "border-cat-ciberseguridad",
  },
  "devops-datos": {
    slug: "devops-datos",
    name: "DevOps, Cloud y Datos",
    short: "DevOps/Datos",
    description: "Docker, CI/CD, Linux, Terraform, SQL y modelado de datos practicando paso a paso.",
    text: "text-cat-devops-datos",
    bg: "bg-cat-devops-datos",
    border: "border-cat-devops-datos",
  },
};

export const LEVEL_LABEL: Record<Level, string> = {
  principiante: "Principiante",
  intermedio: "Intermedio",
  avanzado: "Avanzado",
};

export const TYPE_LABEL: Record<PromptType, string> = {
  tutor: "Tutor",
  ejercicios: "Ejercicios",
  "code-review": "Code review",
  entrevista: "Entrevista",
  proyecto: "Proyecto",
  ctf: "CTF",
  explicador: "Explicador",
};
