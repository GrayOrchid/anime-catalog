"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const Sidebar = dynamic(
  () => import("@/components/sidebar/sidebar").then((module) => module.Sidebar),
  { ssr: false },
);

const SIDEBAR_LOAD_DELAY_MS = 700;

export function SidebarLoader() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setReady(true), SIDEBAR_LOAD_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  return ready ? <Sidebar /> : null;
}
