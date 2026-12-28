"use client";

import Link from "next/link";
import { useFavorites } from "@/lib/storage";
import { BookmarkIcon } from "./icons";

export function SavedLink() {
  const { favorites } = useFavorites();
  return (
    <Link href="/?guardados=1" className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-white/80 hover:bg-white/10 hover:text-white">
      <BookmarkIcon width={16} height={16} />
      <span className="hidden sm:inline">Guardados</span>
      {favorites.length > 0 && <span className="tabular-nums text-white/50">{favorites.length}</span>}
    </Link>
  );
}
