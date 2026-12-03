"use client";

import { MoonIcon, SunIcon } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect } from "react";

import { META_THEME_COLORS } from "@/config/site";

export function ToggleTheme() {
  const { resolvedTheme, setTheme } = useTheme();
  useEffect(() => {
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute(
        "content",
        resolvedTheme === "dark"
          ? META_THEME_COLORS.dark
          : META_THEME_COLORS.light
      );
  }, [resolvedTheme]);
  return (
    <button
      className="icon-button theme-toggle"
      type="button"
      aria-label="Toggle theme"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      <SunIcon
        className="theme-sun"
        size={18}
        strokeWidth={1.5}
        aria-hidden="true"
      />
      <MoonIcon
        className="theme-moon"
        size={18}
        strokeWidth={1.5}
        aria-hidden="true"
      />
    </button>
  );
}
