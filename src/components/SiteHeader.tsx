import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          <span className="font-semibold text-fg">prompteAr</span> · prompts para aprender con IA, en español e inglés.
        </p>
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
