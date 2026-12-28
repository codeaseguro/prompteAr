"use client";

import { useEffect, useState } from "react";
import { useTheme, type Theme } from "@/lib/storage";
import { MoonIcon, SunIcon } from "./icons";

export function ThemeToggle() {
  const { setTheme } = useTheme();
  const [current, setCurrent] = useState<Theme | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- leer el tema aplicado tras hidratar
    setCurrent(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
  }, []);

  const next: Theme = current === "dark" ? "light" : "dark";
  return (
    <button
      type="button"
      onClick={() => {
        setTheme(next);
        setCurrent(next);
      }}
      className="grid size-10 place-items-center rounded-full border border-border text-fg hover:bg-surface-2"
      aria-label={current === "dark" ? "Cambiar a tema claro" : "Cambiar a tema oscuro"}
    >
      {current === "dark" ? <SunIcon /> : <MoonIcon />}
    </button>
  );
}
