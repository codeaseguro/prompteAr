import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-start gap-4 py-16">
      <p className="font-mono text-sm text-muted">404</p>
      <h1 className="text-3xl font-semibold tracking-tight">No encontramos esta página</h1>
      <Link href="/" className="text-accent underline">Ir a los prompts</Link>
    </div>
  );
}
