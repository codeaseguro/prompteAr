"use client";

/**
 * Métricas de producto con Umami (sin cookies, sin datos personales).
 * Sólo se envían identificadores de contenido (slug, categoría, idioma…), nunca
 * texto escrito por el usuario (búsquedas, variables). Si Umami no está cargado
 * (bloqueador, dev, sin ID), todo es no-op.
 */
type EventMap = {
  copiar: { slug: string; categoria: string; idioma: string; origen: "tarjeta" | "detalle" };
  compartir: { slug: string; categoria: string; metodo: "nativo" | "enlace" };
  guardar: { slug: string; categoria: string; accion: "agregar" | "quitar" };
  filtrar: { filtro: "categoria" | "nivel" | "tipo" | "orden" | "guardados"; valor: string };
  buscar: { con_resultados: boolean };
  idioma: { idioma: string };
  votar: { slug: string; categoria: string; voto: "si" | "no"; desde_ia: boolean };
};

declare global {
  interface Window {
    umami?: { track: (event: string, data?: Record<string, string | number | boolean>) => void };
  }
}

export function track<E extends keyof EventMap>(event: E, data: EventMap[E]) {
  try {
    window.umami?.track(event, data);
  } catch {
    /* las métricas nunca deben romper la UI */
  }
}
