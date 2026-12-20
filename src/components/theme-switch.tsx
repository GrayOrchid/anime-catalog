"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";

function useSwitchTheme() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  return { mounted, resolvedTheme, toggleTheme };
}

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="3.75" />
      <path d="M12 2.75v2M12 19.25v2M21.25 12h-2M4.75 12h-2m15.79-6.54-1.42 1.42M6.88 17.12l-1.42 1.42m13.08 0-1.42-1.42M6.88 6.88 5.46 5.46" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M20.1 15.05A8.55 8.55 0 0 1 8.95 3.9 8.65 8.65 0 1 0 20.1 15.05Z" />
      <path d="M16.75 4.25v3m1.5-1.5h-3" />
    </svg>
  );
}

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
