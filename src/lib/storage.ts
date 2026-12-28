"use client";

import { useSyncExternalStore } from "react";
import { z } from "zod";
import { LangSchema, type Lang } from "./schema";

/**
 * Wrapper seguro de localStorage (OWASP A08):
 * - try/catch en cada acceso (modo privado, storage bloqueado).
 * - Todo lo leído se valida con zod; si está corrupto se descarta.
 * - Sólo guarda preferencias no sensibles.
 */
const PREFIX = "promptear:";
const listeners = new Set<() => void>();

function read<T>(key: string, schema: z.ZodType<T>, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(PREFIX + key);
    if (raw === null) return fallback;
    const parsed = schema.safeParse(JSON.parse(raw));
    if (parsed.success) return parsed.data;
    window.localStorage.removeItem(PREFIX + key);
  } catch {
    /* storage no disponible o JSON inválido */
  }
  return fallback;
}

function write(key: string, value: unknown) {
  try {
    window.localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    /* ignorar: la app funciona sin storage */
  }
  cache.delete(key);
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key?.startsWith(PREFIX)) {
      cache.clear();
      cb();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

// Cache para que useSyncExternalStore reciba referencias estables.
const cache = new Map<string, unknown>();
function cached<T>(key: string, schema: z.ZodType<T>, fallback: T): T {
  if (!cache.has(key)) cache.set(key, read(key, schema, fallback));
  return cache.get(key) as T;
}

const SlugList = z.array(z.string().regex(/^[a-z0-9-]{1,80}$/)).max(500);
const EMPTY: string[] = [];

export function useFavorites() {
  const favorites = useSyncExternalStore(
    subscribe,
    () => cached("favorites", SlugList, EMPTY),
    () => EMPTY,
  );
  const toggle = (slug: string) => {
    const next = favorites.includes(slug) ? favorites.filter((s) => s !== slug) : [...favorites, slug];
    write("favorites", next);
  };
  return { favorites, toggle, isFavorite: (slug: string) => favorites.includes(slug) };
}

export function useStoredPromptLang() {
  const stored = useSyncExternalStore(
    subscribe,
    () => cached<Lang | null>("promptLang", LangSchema.nullable(), null),
    () => null,
  );
  return { stored, setStored: (l: Lang) => write("promptLang", l) };
}

// Votos: un voto por prompt y por navegador (evita votos repetidos sin necesidad de cuentas).
export type Vote = "si" | "no";
const VotesSchema = z.record(z.string().regex(/^[a-z0-9-]{1,80}$/), z.enum(["si", "no"]));
const NO_VOTES: Record<string, Vote> = {};

export function useVote(slug: string) {
  const votes = useSyncExternalStore(
    subscribe,
    () => cached("votes", VotesSchema, NO_VOTES),
    () => NO_VOTES,
  );
  const vote = (v: Vote) => write("votes", { ...votes, [slug]: v });
  return { current: votes[slug] ?? null, vote };
}

const ThemeSchema = z.enum(["light", "dark"]);
export type Theme = z.infer<typeof ThemeSchema>;

export function useTheme() {
  const stored = useSyncExternalStore(
    subscribe,
    () => cached<Theme | null>("theme", ThemeSchema.nullable(), null),
    () => null,
  );
  const setTheme = (t: Theme) => {
    document.documentElement.dataset.theme = t;
    write("theme", t);
  };
  return { stored, setTheme };
}
