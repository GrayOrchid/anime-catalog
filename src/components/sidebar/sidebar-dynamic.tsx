"use client";

import dynamic from "next/dynamic";

const Sidebar = dynamic(
  () => import("./sidebar").then((module) => module.Sidebar),
  { ssr: false },
);

export function SidebarDynamic() {
  return <Sidebar />;
}
