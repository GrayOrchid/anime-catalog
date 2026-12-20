"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";

export function useSwitchTheme() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  return { mounted, resolvedTheme, toggleTheme };
}
