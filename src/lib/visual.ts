import type { Category } from "./schema";

export interface Palette {
  /** Fondo sólido saturado de la tarjeta. */
  tile: string;
}

// Estilo neo-brutalista: colores sólidos saturados por categoría, borde negro grueso
// y sombra dura (sin blur). Cada categoría alterna 3 tonos dentro del grupo.
// Clases estáticas: Tailwind no genera clases dinámicas y la CSP bloquea estilos inline.
const TILES: Record<Category, string[]> = {
  logica: ["bg-amber-300", "bg-orange-300", "bg-yellow-300"],
  programacion: ["bg-sky-300", "bg-blue-300", "bg-cyan-300"],
  arquitectura: ["bg-violet-300", "bg-purple-300", "bg-fuchsia-300"],
  ciberseguridad: ["bg-rose-300", "bg-red-300", "bg-pink-300"],
  "devops-datos": ["bg-emerald-300", "bg-teal-300", "bg-lime-300"],
};

export function paletteFor(category: Category, variant: number): Palette {
  const t = TILES[category];
  return { tile: t[variant % t.length]! };
}

/** Borde + sombra dura compartidos (en oscuro la sombra pasa a clara para que se vea). */
export const BRUTAL_FRAME =
  "border-[3px] border-neutral-950 shadow-[6px_6px_0_0_#0a0a0a] dark:shadow-[6px_6px_0_0_#f5f5f4]";
