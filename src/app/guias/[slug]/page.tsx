import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getGuide } from "@/lib/content";

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const g = getGuide((await params).slug);
  return g ? { title: g.title, description: g.summary } : {};
}

export default async function GuidePage({ params }: { params: Params }) {
  const g = getGuide((await params).slug);
  if (!g) notFound();
  return (
    <article className="mx-auto flex max-w-2xl flex-col gap-8 pt-6">
      <nav aria-label="Migas" className="text-sm text-muted">
        <Link href="/guias" className="hover:text-fg">Guías</Link>
      </nav>
      <header>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{g.title}</h1>
        <p className="mt-3 text-lg text-muted">{g.summary}</p>
      </header>
      {g.sections.map((s) => (
        <section key={s.heading} className="flex flex-col gap-3 text-[16px] leading-relaxed">
          <h2 className="text-xl font-semibold tracking-tight">{s.heading}</h2>
          {s.paragraphs.map((t) => <p key={t}>{t}</p>)}
          {s.bullets.length > 0 && <ul className="list-disc space-y-1.5 pl-5">{s.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
        </section>
      ))}
      <Link href="/" className="self-start rounded-xl bg-accent px-5 py-3 font-semibold text-accent-fg hover:opacity-90">
        Explorar prompts
      </Link>
    </article>
  );
}
