"use client";

// Mensaje genérico: nunca mostrar stack traces ni detalles internos (OWASP A10).
export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-start gap-4 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Algo salió mal</h1>
      <p className="text-muted">Ocurrió un error inesperado. Probá de nuevo en unos segundos.</p>
      <button type="button" onClick={reset} className="rounded-xl bg-accent px-5 py-2.5 font-semibold text-accent-fg">
        Reintentar
      </button>
    </div>
  );
}
