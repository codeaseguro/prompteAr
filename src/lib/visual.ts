import type { Category } from "./schema";

export interface Palette {
  tile: string;
  /** Superficie de la ventana de terminal. */
  panel: string;
  soft: string;
}

const panel = "bg-black/20 border-white/20";
const soft = "text-white/70";

// Mismo estilo para todas las tarjetas (degradado intenso + terminal); sólo cambia el color.
// Cada categoría tiene su tono y 3 variantes que se alternan dentro del grupo.
// Clases estáticas: Tailwind no genera clases dinámicas y la CSP bloquea estilos inline.
const GRADIENTS: Record<Category, string[]> = {
  logica: [
    "bg-linear-to-br from-amber-400 via-orange-500 to-orange-700",
    "bg-linear-to-br from-yellow-400 via-amber-500 to-orange-600",
    "bg-linear-to-br from-orange-400 via-orange-600 to-red-700",
  ],
  programacion: [
    "bg-linear-to-br from-sky-400 via-blue-500 to-blue-800",
    "bg-linear-to-br from-cyan-400 via-sky-600 to-indigo-700",
    "bg-linear-to-br from-blue-400 via-indigo-600 to-indigo-900",
  ],
  arquitectura: [
    "bg-linear-to-br from-fuchsia-400 via-purple-600 to-purple-900",
    "bg-linear-to-br from-violet-400 via-violet-600 to-indigo-800",
    "bg-linear-to-br from-pink-400 via-fuchsia-600 to-purple-800",
  ],
  ciberseguridad: [
    "bg-linear-to-br from-rose-500 via-red-600 to-red-900",
    "bg-linear-to-br from-red-400 via-rose-600 to-rose-900",
    "bg-linear-to-br from-orange-500 via-red-600 to-rose-900",
  ],
  "devops-datos": [
    "bg-linear-to-br from-emerald-400 via-teal-600 to-teal-900",
    "bg-linear-to-br from-teal-400 via-cyan-600 to-cyan-900",
    "bg-linear-to-br from-green-400 via-emerald-600 to-emerald-900",
  ],
};

export function paletteFor(category: Category, variant: number): Palette {
  const g = GRADIENTS[category];
  return { tile: `${g[variant % g.length]} text-white`, panel, soft };
}
