import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CategoryBadge, NewBadge } from "@/components/CategoryBadge";
import { FavoriteButton, ShareButton } from "@/components/FavoriteButton";
import { GalleryCard } from "@/components/GalleryCard";
import { ArrowLeftIcon } from "@/components/icons";
import { PromptViewer } from "@/components/PromptViewer";
import { PromptVisual } from "@/components/PromptVisual";
import { VoteCard } from "@/components/VoteCard";
import { CATEGORY_META, LEVEL_LABEL, TYPE_LABEL } from "@/lib/categories";
import { getPrompt, getPromptsBySlugs, toGalleryItem } from "@/lib/content";
import { pick } from "@/lib/params";
import { LangSchema } from "@/lib/schema";
import { z } from "zod";

type Params = Promise<{ categoria: string; slug: string }>;
type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { categoria, slug } = await params;
  const p = getPrompt(categoria, slug);
  return p ? { title: p.title, description: p.summary } : {};
}

export default async function PromptPage({ params, searchParams }: { params: Params; searchParams: SearchParams }) {
  const { categoria, slug } = await params;
  const p = getPrompt(categoria, slug);
  if (!p) notFound();
  const sp = await searchParams;
  const lang = pick(sp, "lang", LangSchema);
  // Llegó desde el enlace de cierre que deja la IA (allowlist: sólo "ia").
  const fromAI = pick(sp, "utm_source", z.literal("ia")) === "ia";
  const item = toGalleryItem(p);
  const m = CATEGORY_META[p.category];
  const related = getPromptsBySlugs(p.related).map((r) => toGalleryItem(r));
  const path = `/prompts/${p.category}/${p.slug}`;

  return (
    <div className="mx-auto flex max-w-[1400px] flex-col gap-10 sm:gap-12">
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
        {/* Columna visual */}
        <div className="order-2 flex min-w-0 flex-col gap-4 lg:sticky lg:top-6 lg:order-none">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] ring-1 ring-black/5 sm:aspect-[5/4] sm:rounded-[32px] dark:ring-white/5">
            <PromptVisual {...item} large />
            <div className="absolute left-4 top-4 flex gap-1.5">
              <CategoryBadge category={p.category} />
              {item.isNew && <NewBadge />}
            </div>
          </div>
          <div className="rounded-[28px] border border-border bg-surface p-5">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted">Así se ve una conversación</p>
            <div className="flex flex-col gap-2.5">
              {p.example.map((msg, i) => (
                <p
                  key={i}
                  className={`max-w-[90%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    msg.role === "tu" ? "self-end rounded-br-md bg-fg text-bg" : "self-start rounded-bl-md bg-surface-2"
                  }`}
                >
                  {msg.text}
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* Columna de acción */}
        <div className="order-1 flex min-w-0 flex-col gap-5 lg:order-none">
          {fromAI && <VoteCard slug={p.slug} category={p.category} fromAI highlight />}
          <Link href={`/?categoria=${p.category}`} className="inline-flex w-fit items-center gap-1.5 text-sm text-muted hover:text-fg">
            <ArrowLeftIcon width={16} height={16} /> {m.name}
          </Link>
          <div>
            <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tight sm:text-5xl sm:leading-[1.05]">{p.title}</h1>
            <p className="mt-3 text-lg text-muted">{p.summary}</p>
          </div>
          <div className="flex flex-wrap gap-1.5 text-xs">
            {[LEVEL_LABEL[p.level], TYPE_LABEL[p.type], p.duration, "ES · EN"].map((x) => (
              <span key={x} className="rounded-full bg-surface-2 px-3 py-1.5 font-medium">{x}</span>
            ))}
            {p.tags.map((t) => (
              <Link key={t} href={`/?q=${encodeURIComponent(t)}`} className="rounded-full border border-border px-3 py-1.5 text-muted hover:text-fg">
                #{t}
              </Link>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            <FavoriteButton slug={p.slug} category={p.category} />
            <ShareButton path={path} title={p.title} slug={p.slug} category={p.category} />
          </div>

          <PromptViewer prompt={p.prompt} variables={p.variables} initialLang={lang} slug={p.slug} category={p.category} />

          {!fromAI && <VoteCard slug={p.slug} category={p.category} fromAI={false} />}

          <div className="flex flex-col gap-2">
            <Disclosure title="Qué vas a aprender" open items={p.learn} />
            <Disclosure title="Cómo usarlo" items={p.howTo} ordered />
            <Disclosure title="Personalizalo" items={p.customize} />
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="rel" className="flex flex-col gap-4">
          <h2 id="rel" className="px-1 text-xl font-semibold tracking-tight">Seguí con</h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => <GalleryCard key={r.slug} item={r} />)}
          </div>
        </section>
      )}
    </div>
  );
}

function Disclosure({ title, items, open, ordered }: { title: string; items: string[]; open?: boolean; ordered?: boolean }) {
  const List = ordered ? "ol" : "ul";
  return (
    <details open={open} className="group rounded-2xl border border-border bg-surface px-5 py-4">
      <summary className="flex cursor-pointer list-none items-center justify-between font-medium [&::-webkit-details-marker]:hidden">
        {title}
        <span aria-hidden className="text-muted transition group-open:rotate-45">+</span>
      </summary>
      <List className={`mt-3 space-y-1.5 pl-5 text-[15px] leading-relaxed text-muted ${ordered ? "list-decimal" : "list-disc"}`}>
        {items.map((x) => <li key={x}>{x}</li>)}
      </List>
    </details>
  );
}
