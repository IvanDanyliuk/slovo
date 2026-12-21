"use client";

import { useTheme } from "next-themes";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="cursor-pointer rounded-md border border-line px-3 py-1.5 text-sm text-muted hover:text-fg"
    >
      {/* CSS замість стану: без розбіжностей під час гідратації */}
      <span className="dark:hidden">Темна тема</span>
      <span className="hidden dark:inline">Світла тема</span>
    </button>
  );
}
