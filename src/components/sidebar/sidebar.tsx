"use client";

import { useEffect, useState } from "react";
import { menuItems } from "./model/menu-items";
import { SidebarPanel } from "./ui/sidebar-panel";
import { SidebarTrigger } from "./ui/sidebar-trigger";
import "./sidebar.css";

const SIDEBAR_PANEL_ID = "anime-catalog-sidebar";

export function Sidebar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // The placeholder belongs to server markup outside this sidebar's React subtree; remove it once the working trigger is mounted.
    document.getElementById("sidebar-trigger-placeholder")?.remove();
  }, []);

  return (
    <>
      <SidebarTrigger
        expanded={open}
        controls={SIDEBAR_PANEL_ID}
        onClick={() => setOpen((current) => !current)}
      />
      {open ? <SidebarPanel id={SIDEBAR_PANEL_ID} menuItems={menuItems} /> : null}
    </>
  );
}
