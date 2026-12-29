import Link from "next/link";
import { CODEASEGURO_URL } from "@/lib/brand";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <p>
            <span className="font-semibold text-fg">PrompteAr</span> · Prompts estructurados para aprender. En español e inglés.
          </p>
          <p>
            Un proyecto de{" "}
            <a href={CODEASEGURO_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-fg underline-offset-4 hover:underline">
              codeaseguro.dev
            </a>{" "}
            · seguridad por diseño.
          </p>
          <p className="text-xs">
            Código bajo licencia MIT · Prompts bajo{" "}
            <a
              href="https://creativecommons.org/licenses/by/4.0/deed.es"
              target="_blank"
              rel="noopener noreferrer license"
              className="underline underline-offset-4 hover:text-fg"
            >
              CC BY 4.0
            </a>
          </p>
        </div>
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
