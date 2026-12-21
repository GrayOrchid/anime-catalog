"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { menuItems } from "./model/menu-items";
import { SidebarPanel } from "./ui/sidebar-panel";
import { SidebarTrigger } from "./ui/sidebar-trigger";
import {
  reducedMotionSidebarBackdropVariants,
  reducedMotionSidebarPanelVariants,
  sidebarBackdropVariants,
  sidebarPanelVariants,
} from "./sidebarAnimations";
import "./sidebar.css";

const SIDEBAR_PANEL_ID = "anime-catalog-sidebar";

export function Sidebar() {
  const [open, setOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const panelVariants = prefersReducedMotion ? reducedMotionSidebarPanelVariants : sidebarPanelVariants;
  const backdropVariants = prefersReducedMotion ? reducedMotionSidebarBackdropVariants : sidebarBackdropVariants;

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
      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            key="sidebar-backdrop"
            className="sidebar-backdrop"
            aria-hidden="true"
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            onClick={() => setOpen(false)}
          />
        ) : null}
      </AnimatePresence>
      <AnimatePresence initial={false}>
        {open ? (
          <motion.aside
            key="sidebar-panel"
            className="sidebar-panel"
            id={SIDEBAR_PANEL_ID}
            aria-hidden={!open}
            variants={panelVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
          >
            <SidebarPanel menuItems={menuItems} />
          </motion.aside>
        ) : null}
      </AnimatePresence>
    </>
  );
}
