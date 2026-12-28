import type { Metadata } from "next";
import Link from "next/link";
import { getAllGuides } from "@/lib/content";

export const metadata: Metadata = { title: "Guías", description: "Cómo sacarle el máximo a los prompts de aprendizaje." };

export default function GuidesPage() {
  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-8 pt-6">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Guías</h1>
      <div className="grid gap-4 sm:grid-cols-2">
        {getAllGuides().map((g) => (
          <Link key={g.slug} href={`/guias/${g.slug}`} className="rounded-2xl border border-border bg-surface p-6 hover:bg-surface-2">
            <h2 className="font-semibold">{g.title}</h2>
            <p className="mt-2 text-sm text-muted">{g.summary}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
