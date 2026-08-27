"use client";

import { MoonIcon, SunIcon } from "./icons";

export function ThemeToggle() {
  function toggle() {
    const isDark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch {
      // localStorage unavailable (private mode, etc.) - theme just won't persist.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="focus-ring flex h-10 w-10 items-center justify-center rounded-sm text-foreground transition-colors hover:text-accent motion-reduce:transition-none"
      aria-label="Toggle theme"
    >
      <SunIcon className="hidden h-4 w-4 dark:block" />
      <MoonIcon className="block h-4 w-4 dark:hidden" />
    </button>
  );
}
