"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import type { MouseEvent, ReactNode } from "react";
import { CODEASEGURO_URL } from "@/lib/brand";
import { useFavorites } from "@/lib/storage";
import { BookIcon, BookmarkIcon, HomeIcon, InfoIcon, SearchIcon } from "./icons";
import { ThemeToggle } from "./ThemeToggle";

/** Enfoca el buscador si ya estamos en la galería; si no, navega a "/#buscar". */
function onSearchClick(e: MouseEvent, pathname: string) {
  if (pathname !== "/") return;
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: "smooth" });
  document.getElementById("buscar")?.focus({ preventScroll: true });
}

function useNavState() {
  const pathname = usePathname();
  const sp = useSearchParams();
  const saved = sp.get("guardados") === "1";
  const { favorites } = useFavorites();
  return {
    pathname,
    favorites: favorites.length,
    isHome: (pathname === "/" || pathname.startsWith("/prompts")) && !saved,
    isSaved: pathname === "/" && saved,
    isGuides: pathname.startsWith("/guias"),
    isAbout: pathname === "/about",
  };
}

/** Isotipo de prompteAr: globo de diálogo con "?" (mismo diseño que src/app/icon.svg). */
export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden className={className}>
      <rect width="64" height="64" rx="16" fill="#0EA5E9" />
      <path d="M13 19a7 7 0 0 1 7-7h24a7 7 0 0 1 7 7v17a7 7 0 0 1-7 7H31l-9.5 8.5V43H20a7 7 0 0 1-7-7Z" fill="#FFFFFF" />
      <path d="M27 23.5a5 5 0 1 1 7.4 4.4c-1.5.8-2.4 1.9-2.4 3.4v.7" fill="none" stroke="#0EA5E9" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="32" cy="37.2" r="2.5" fill="#F59E0B" />
    </svg>
  );
}

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" aria-label="prompteAr, inicio" className="flex items-center gap-2.5">
      <BrandMark className="size-9 shrink-0" />
      {!compact && (
        <span className="text-xl font-semibold tracking-tight">
          prompte<span className="text-sky-400">Ar</span>
        </span>
      )}
    </Link>
  );
}

function Badge({ n }: { n: number }) {
  if (!n) return null;
  return (
    <span className="absolute -right-1.5 -top-1 grid min-w-[18px] place-items-center rounded-full bg-sky-400 px-1 text-[10px] font-bold leading-[18px] text-neutral-950 tabular-nums">
      {n > 99 ? "99+" : n}
    </span>
  );
}

/* ───────────── Escritorio: barra lateral (estilo red social) ───────────── */

function SideItem({ href, label, active, icon, onClick }: { href: string; label: string; active: boolean; icon: ReactNode; onClick?: (e: MouseEvent) => void }) {
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      title={label}
      className={`flex items-center gap-4 rounded-xl px-3 py-3 transition hover:bg-surface-2 ${active ? "font-semibold" : "text-fg/80"}`}
    >
      <span className="relative shrink-0">{icon}</span>
      <span className="hidden xl:inline">{label}</span>
    </Link>
  );
}

export function SideNav() {
  const s = useNavState();
  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-[76px] flex-col border-r border-border bg-bg px-3 py-6 lg:flex xl:w-64">
      <div className="mb-8 px-1.5">
        <span className="xl:hidden"><Logo compact /></span>
        <span className="hidden xl:block"><Logo /></span>
      </div>
      <nav aria-label="Principal" className="flex flex-1 flex-col gap-1 text-[15px]">
        <SideItem href="/" label="Explorar" active={s.isHome} icon={<HomeIcon filled={s.isHome} width={24} height={24} />} />
        <SideItem href="/#buscar" label="Buscar" active={false} icon={<SearchIcon width={24} height={24} />} onClick={(e) => onSearchClick(e, s.pathname)} />
        <SideItem
          href="/?guardados=1"
          label="Guardados"
          active={s.isSaved}
          icon={<><BookmarkIcon filled={s.isSaved} width={24} height={24} /><Badge n={s.favorites} /></>}
        />
        <SideItem href="/guias" label="Guías" active={s.isGuides} icon={<BookIcon width={24} height={24} />} />
        <SideItem href="/about" label="Acerca" active={s.isAbout} icon={<InfoIcon width={24} height={24} />} />
      </nav>
      <div className="flex flex-col gap-3 px-1">
        <ThemeToggle />
        <a
          href={CODEASEGURO_URL}
          target="_blank" rel="noopener noreferrer"
          title="Un proyecto de codeaseguro.dev"
          className="hidden text-xs text-muted underline-offset-4 hover:text-fg hover:underline xl:block"
        >
          by <span className="font-semibold">codeaseguro.dev</span> ↗
        </a>
      </div>
    </aside>
  );
}

/* ───────────── Celular: encabezado (se va con el scroll) + pestañas abajo ───────────── */

export function MobileTopBar() {
  return (
    <header className="flex items-center justify-between px-4 pb-1 pt-3 lg:hidden">
      <Logo />
      <ThemeToggle />
    </header>
  );
}

function TabItem({ href, label, active, icon, onClick }: { href: string; label: string; active: boolean; icon: ReactNode; onClick?: (e: MouseEvent) => void }) {
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={`flex flex-1 flex-col items-center gap-0.5 py-2 text-[11px] ${active ? "font-semibold text-fg" : "text-muted"}`}
    >
      <span className="relative">{icon}</span>
      {label}
    </Link>
  );
}

export function BottomNav() {
  const s = useNavState();
  return (
    <nav
      aria-label="Principal"
      className="fixed inset-x-0 bottom-0 z-40 flex border-t border-border bg-bg/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden"
    >
      <TabItem href="/" label="Inicio" active={s.isHome} icon={<HomeIcon filled={s.isHome} width={24} height={24} />} />
      <TabItem href="/#buscar" label="Buscar" active={false} icon={<SearchIcon width={24} height={24} />} onClick={(e) => onSearchClick(e, s.pathname)} />
      <TabItem
        href="/?guardados=1"
        label="Guardados"
        active={s.isSaved}
        icon={<><BookmarkIcon filled={s.isSaved} width={24} height={24} /><Badge n={s.favorites} /></>}
      />
      <TabItem href="/guias" label="Guías" active={s.isGuides} icon={<BookIcon width={24} height={24} />} />
    </nav>
  );
}
