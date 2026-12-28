import Link from "next/link";
import { SavedLink } from "./SavedLink";
import { ThemeToggle } from "./ThemeToggle";

/** Navegación flotante tipo "píldora", centrada arriba. */
export function SiteHeader() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-40 flex justify-center px-3">
      <nav
        aria-label="Principal"
        className="pointer-events-auto flex items-center gap-1 rounded-full border border-white/10 bg-neutral-900/85 p-1.5 text-white shadow-2xl shadow-black/30 backdrop-blur-xl"
      >
        <Link href="/" aria-label="prompteAr, inicio" className="flex items-center gap-2 rounded-full py-1 pl-2 pr-3 hover:bg-white/10">
          <span aria-hidden className="grid size-8 place-items-center rounded-full bg-linear-to-br from-amber-300 to-violet-500 font-mono text-[11px] font-bold text-neutral-950">
            {"</>"}
          </span>
          <span className="hidden text-[17px] font-semibold tracking-tight sm:block">
            prompte<span className="text-sky-300">Ar</span>
          </span>
        </Link>
        <Link href="/" className="rounded-full bg-white/10 px-4 py-2 text-sm font-medium hover:bg-white/15">
          Explorar
        </Link>
        <Link href="/guias" className="hidden rounded-full px-3 py-2 text-sm font-medium text-white/80 hover:bg-white/10 hover:text-white sm:block">
          Guías
        </Link>
        <SavedLink />
        <ThemeToggle />
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p><span className="font-semibold text-fg">prompteAr</span> · prompts para aprender tecnología con IA, en español e inglés.</p>
        <nav aria-label="Pie de página" className="flex flex-wrap gap-4">
          <Link href="/guias" className="hover:text-fg">Guías</Link>
          <Link href="/about" className="hover:text-fg">Acerca</Link>
          <Link href="/privacidad" className="hover:text-fg">Privacidad</Link>
          <Link href="/terminos" className="hover:text-fg">Términos</Link>
        </nav>
      </div>
    </footer>
  );
}
