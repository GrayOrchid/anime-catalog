"use client";

import { useEffect, useState } from "react";
import { menuItems } from "./model/menu-items";
import { SidebarPanel } from "./ui/sidebar-panel";
import { SidebarTrigger } from "./ui/sidebar-trigger";
import "./sidebar.css";

const SIDEBAR_PANEL_ID = "anime-catalog-sidebar";

export function Sidebar() {
  const [phase, setPhase] = useState<"closed" | "open" | "closing">("closed");
  const open = phase === "open";
  const panelMounted = phase !== "closed";

  useEffect(() => {
    // The placeholder belongs to server markup outside this sidebar's React subtree; remove it once the working trigger is mounted.
    document.getElementById("sidebar-trigger-placeholder")?.remove();
  }, []);

  const closeSidebar = () => {
    setPhase(window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "closed" : "closing");
  };

  return (
    <>
      <SidebarTrigger
        expanded={open}
        controls={SIDEBAR_PANEL_ID}
        onClick={() => phase === "open" ? closeSidebar() : setPhase("open")}
      />
      {panelMounted ? (
        <SidebarPanel
          id={SIDEBAR_PANEL_ID}
          menuItems={menuItems}
          closing={phase === "closing"}
          onBackdropClick={() => {
            if (phase === "open") closeSidebar();
          }}
          onExitAnimationEnd={(animationName) => {
            if (phase === "closing" && animationName === "sidebar-slide-out") {
              setPhase("closed");
            }
          }}
        />
      ) : null}
    </>
  );
}
