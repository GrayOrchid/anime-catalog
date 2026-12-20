"use client";

import { MoonIcon } from "@/components/icons/theme/moon-icon";
import { SunIcon } from "@/components/icons/theme/sun-icon";
import { useSwitchTheme } from "../lib/use-switch-theme";
import "../theme-switcher.css";

export function ThemeSwitch() {
  const { mounted, resolvedTheme, toggleTheme } = useSwitchTheme();
  const isDark = resolvedTheme === "dark";

  return (
    <button
      className={`theme-switch${isDark ? " theme-switch--dark" : ""}`}
      type="button"
      onClick={toggleTheme}
      disabled={!mounted}
      aria-label={isDark ? "Переключить на светлую тему" : "Переключить на тёмную тему"}
      aria-pressed={mounted && isDark}
    >
      <span className="theme-switch__icon theme-switch__icon--sun">
        <SunIcon />
      </span>
      <span className="theme-switch__icon theme-switch__icon--moon">
        <MoonIcon />
      </span>
    </button>
  );
}
