"use client";

import Fuse from "fuse.js";
import { useEffect, useMemo, useState } from "react";
import { track } from "@/lib/analytics";
import { CATEGORY_META, LEVEL_LABEL, TYPE_LABEL } from "@/lib/categories";
import type { GalleryItem } from "@/lib/content";
import { galleryQuery, SORT_LABEL, SORTS, type GalleryFilters, type Sort } from "@/lib/gallery-params";
import { CATEGORIES, LEVELS, TYPES, type Level } from "@/lib/schema";
import { useFavorites } from "@/lib/storage";
import { GalleryCard } from "./GalleryCard";
import { BookmarkIcon, SearchIcon, SlidersIcon, XIcon } from "./icons";

const LEVEL_ORDER: Record<Level, number> = { principiante: 0, intermedio: 1, avanzado: 2 };
const MAX_QUERY = 80;

export function Gallery({ items, initial }: { items: GalleryItem[]; initial: GalleryFilters }) {
  const [f, setF] = useState<GalleryFilters>(initial);
  const { favorites } = useFavorites();

  const fuse = useMemo(
    () =>
      new Fuse(items, {
        keys: [
          { name: "title", weight: 3 },
          { name: "tags", weight: 2 },
          { name: "summary", weight: 1 },
        ],
        threshold: 0.38,
        ignoreLocation: true,
      }),
    [items],
  );

  const results = useMemo(() => {
    const base = f.q ? fuse.search(f.q).map((r) => r.item) : items;
    const filtered = base.filter(
      (p) =>
        (!f.category || p.category === f.category) &&
        (!f.level || p.level === f.level) &&
        (!f.type || p.type === f.type) &&
        (!f.saved || favorites.includes(p.slug)),
    );
    // Con búsqueda activa y orden "destacados", se respeta la relevancia de Fuse.
    if (f.sort === "destacados" && f.q) return filtered;
    const sorted = [...filtered];
    const cmp: Record<Sort, (a: GalleryItem, b: GalleryItem) => number> = {
      destacados: (a, b) => a.rank - b.rank,
      recientes: (a, b) => b.added.localeCompare(a.added) || a.rank - b.rank,
      az: (a, b) => a.title.localeCompare(b.title, "es"),
      "nivel-asc": (a, b) => LEVEL_ORDER[a.level] - LEVEL_ORDER[b.level] || a.rank - b.rank,
      "nivel-desc": (a, b) => LEVEL_ORDER[b.level] - LEVEL_ORDER[a.level] || a.rank - b.rank,
    };
    return sorted.sort(cmp[f.sort]);
  }, [f, fuse, items, favorites]);

  // Agrupar por categoría (en el orden de CATEGORIES), respetando el orden elegido dentro de cada grupo.
  const groups = useMemo(
    () =>
      CATEGORIES.map((category) => ({ category, items: results.filter((r) => r.category === category) })).filter(
        (g) => g.items.length > 0,
      ),
    [results],
  );

  const countByCat = useMemo(() => {
    const m = new Map<string, number>();
    for (const i of items) m.set(i.category, (m.get(i.category) ?? 0) + 1);
    return m;
  }, [items]);

  function update(patch: Partial<GalleryFilters>) {
    const next = { ...f, ...patch };
    setF(next);
    window.history.replaceState(null, "", `/${galleryQuery(next)}`);
    // Sólo valores de allowlists; nunca el texto de búsqueda.
    if (patch.category !== undefined && patch.category !== f.category) track("filtrar", { filtro: "categoria", valor: patch.category ?? "todas" });
    if (patch.level !== undefined && patch.level !== f.level) track("filtrar", { filtro: "nivel", valor: patch.level ?? "todos" });
    if (patch.type !== undefined && patch.type !== f.type) track("filtrar", { filtro: "tipo", valor: patch.type ?? "todos" });
    if (patch.sort !== undefined && patch.sort !== f.sort) track("filtrar", { filtro: "orden", valor: patch.sort });
    if (patch.saved !== undefined && patch.saved !== f.saved) track("filtrar", { filtro: "guardados", valor: String(patch.saved) });
  }

  // Pestaña "Buscar" desde otra página: llega a "/#buscar" y enfoca el buscador.
  useEffect(() => {
    const focusIfHash = () => {
      if (window.location.hash === "#buscar") document.getElementById("buscar")?.focus();
    };
    focusIfHash();
    window.addEventListener("hashchange", focusIfHash);
    return () => window.removeEventListener("hashchange", focusIfHash);
  }, []);

  // Búsqueda: un evento 1 s después de dejar de escribir, sólo con "hubo resultados o no".
  const hasQuery = f.q.trim().length >= 2;
  const hasResults = results.length > 0;
  useEffect(() => {
    if (!hasQuery) return;
    const t = window.setTimeout(() => track("buscar", { con_resultados: hasResults }), 1000);
    return () => window.clearTimeout(t);
  }, [f.q, hasQuery, hasResults]);

  const extraFilters = (f.level ? 1 : 0) + (f.type ? 1 : 0);
  const anyFilter = !!(f.q || f.category || f.level || f.type || f.saved);
  const reset = () => update({ q: "", category: null, level: null, type: null, saved: false });

  return (
    <div className="flex flex-col gap-4">
      {/* Barra de filtros */}
      <div className="sticky top-2 z-30 -mx-1 rounded-[22px] border border-border bg-surface/85 p-2 shadow-lg shadow-black/5 backdrop-blur-xl lg:top-4">
        <div className="flex items-center gap-2">
          <label className="relative flex min-w-0 flex-1 items-center">
            <span className="sr-only">Buscar prompts</span>
            <SearchIcon className="pointer-events-none absolute left-3.5 text-muted" />
            <input
              id="buscar"
              type="search"
              enterKeyHint="search"
              value={f.q}
              maxLength={MAX_QUERY}
              autoComplete="off"
              onChange={(e) => update({ q: e.target.value.slice(0, MAX_QUERY) })}
              placeholder="Buscar prompts…"
              className="h-10 w-full rounded-full bg-surface-2 pl-10 pr-4 text-sm outline-none placeholder:text-muted focus-visible:ring-2 focus-visible:ring-ring"
            />
          </label>

          <button
            type="button"
            popoverTarget="filtros"
            aria-label="Filtros y orden"
            className="relative inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-surface-2 px-3 text-sm font-medium hover:bg-border sm:px-4"
          >
            <SlidersIcon width={16} height={16} />
            <span className="hidden sm:inline">Filtros</span>
            {extraFilters > 0 && <span className="grid size-5 place-items-center rounded-full bg-accent text-[11px] text-accent-fg">{extraFilters}</span>}
          </button>

          <label className="relative hidden sm:block">
            <span className="sr-only">Ordenar</span>
            <select
              value={f.sort}
              onChange={(e) => {
                const v = SORTS.find((s) => s === e.target.value);
                if (v) update({ sort: v });
              }}
              className="h-10 cursor-pointer appearance-none rounded-full bg-surface-2 pl-4 pr-9 text-sm font-medium outline-none hover:bg-border focus-visible:ring-2 focus-visible:ring-ring"
            >
              {SORTS.map((s) => (
                <option key={s} value={s}>{SORT_LABEL[s]}</option>
              ))}
            </select>
            <span aria-hidden className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-muted">▾</span>
          </label>
        </div>

        <div role="group" aria-label="Categoría" className="no-scrollbar mt-2 flex gap-1.5 overflow-x-auto">
          {f.saved && (
            <Chip active onClick={() => update({ saved: false })}>
              <BookmarkIcon filled width={14} height={14} />
              Guardados <span className="opacity-60">{favorites.length}</span>
              <XIcon width={12} height={12} />
            </Chip>
          )}
          <Chip active={!f.category && !f.saved} onClick={() => update({ category: null, saved: false })}>
            Todo <span className="opacity-50">{items.length}</span>
          </Chip>
          {CATEGORIES.map((c) => (
            <Chip key={c} active={f.category === c} onClick={() => update({ category: f.category === c ? null : c })}>
              <span className={`size-2 rounded-full ${CATEGORY_META[c].bg}`} />
              {CATEGORY_META[c].short}
              <span className="opacity-50">{countByCat.get(c) ?? 0}</span>
            </Chip>
          ))}
        </div>
      </div>

      {/* Panel de filtros: popover nativo (cierre con Esc / click afuera, sin JS propio) */}
      <div
        id="filtros"
        popover="auto"
        className="fixed inset-x-0 bottom-0 top-auto m-0 max-h-[85dvh] w-full max-w-none overflow-y-auto rounded-t-3xl border border-border bg-surface p-5 pb-[calc(20px+env(safe-area-inset-bottom))] text-fg shadow-2xl backdrop:bg-black/40 sm:inset-x-0 sm:bottom-auto sm:top-28 sm:mx-auto sm:w-[min(92vw,28rem)] sm:rounded-3xl sm:pb-5"
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-semibold">Filtros</h2>
          <button type="button" popoverTarget="filtros" popoverTargetAction="hide" aria-label="Cerrar" className="grid size-8 place-items-center rounded-full hover:bg-surface-2">
            <XIcon width={16} height={16} />
          </button>
        </div>
        <div className="sm:hidden">
          <FilterGroup label="Ordenar">
            {SORTS.map((s) => (
              <Chip key={s} active={f.sort === s} onClick={() => update({ sort: s })}>{SORT_LABEL[s]}</Chip>
            ))}
          </FilterGroup>
        </div>
        <FilterGroup label="Nivel">
          {LEVELS.map((l) => (
            <Chip key={l} active={f.level === l} onClick={() => update({ level: f.level === l ? null : l })}>{LEVEL_LABEL[l]}</Chip>
          ))}
        </FilterGroup>
        <FilterGroup label="Tipo">
          {TYPES.map((t) => (
            <Chip key={t} active={f.type === t} onClick={() => update({ type: f.type === t ? null : t })}>{TYPE_LABEL[t]}</Chip>
          ))}
        </FilterGroup>
        <div className="mt-5 flex justify-between gap-2">
          <button type="button" onClick={() => update({ level: null, type: null })} className="text-sm text-muted underline-offset-4 hover:underline">
            Limpiar filtros
          </button>
          <button type="button" popoverTarget="filtros" popoverTargetAction="hide" className="rounded-full bg-fg px-4 py-2 text-sm font-semibold text-bg">
            Ver {results.length} prompts
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between px-1 text-sm text-muted">
        <p aria-live="polite">
          {results.length} {results.length === 1 ? "prompt" : "prompts"}
          {f.saved && " guardados"}
        </p>
        {anyFilter && (
          <button type="button" onClick={reset} className="underline-offset-4 hover:text-fg hover:underline">Quitar filtros</button>
        )}
      </div>

      {results.length ? (
        <div className="flex flex-col gap-10 sm:gap-12">
          {groups.map(({ category, items: groupItems }) => {
            const m = CATEGORY_META[category];
            return (
              <section key={category} aria-labelledby={`grupo-${category}`} className="flex flex-col gap-4">
                <header className="flex flex-wrap items-end justify-between gap-x-6 gap-y-1 px-1">
                  <div className="min-w-0">
                    <h2 id={`grupo-${category}`} className="flex items-center gap-2.5 text-xl font-semibold tracking-tight sm:text-2xl">
                      <span aria-hidden className={`size-3 rounded-full ${m.bg}`} />
                      {m.name}
                      <span className="text-base font-normal text-muted">{groupItems.length}</span>
                    </h2>
                    <p className="mt-1 hidden max-w-2xl text-sm text-muted sm:block">{m.description}</p>
                  </div>
                  {!f.category && (
                    <button
                      type="button"
                      onClick={() => {
                        update({ category });
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="text-sm text-muted underline-offset-4 hover:text-fg hover:underline"
                    >
                      Ver sólo {m.short} →
                    </button>
                  )}
                </header>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
                  {groupItems.map((item) => (
                    <GalleryCard key={item.slug} item={item} />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      ) : (
        <div className="grid place-items-center rounded-[28px] border border-dashed border-border px-6 py-20 text-center text-muted">
          <p>{f.saved && !favorites.length ? "Todavía no guardaste prompts. Usá el ícono de marcador en cualquier tarjeta." : "No hay prompts con esos filtros."}</p>
          <button type="button" onClick={reset} className="mt-3 text-accent underline">Ver todos</button>
        </div>
      )}
    </div>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 text-sm transition ${
        active ? "bg-fg text-bg" : "text-muted hover:bg-surface-2 hover:text-fg"
      }`}
    >
      {children}
    </button>
  );
}

function FilterGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div role="group" aria-label={label} className="mb-4">
      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">{label}</p>
      <div className="flex flex-wrap gap-1.5">{children}</div>
    </div>
  );
}
