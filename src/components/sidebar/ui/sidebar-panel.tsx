import { ThemeSwitch } from "@/components/switch-theme/ui/theme-switch";
import { SidebarMenuItem } from "./sidebar-menu-item";
import type { SidebarPanelProps } from "./types";

export function SidebarPanel({ id, menuItems, closing, onBackdropClick, onExitAnimationEnd }: SidebarPanelProps) {
  return (
    <>
      <div
        className={`sidebar-backdrop${closing ? " sidebar-backdrop--closing" : ""}`}
        aria-hidden="true"
        onClick={onBackdropClick}
      />
      <aside
        className={`sidebar-panel${closing ? " sidebar-panel--closing" : ""}`}
        id={id}
        aria-hidden={closing}
        inert={closing}
        onAnimationEnd={(event) => {
          if (event.target === event.currentTarget) onExitAnimationEnd(event.animationName);
        }}
      >
        <nav className="sidebar-navigation" aria-label="Основная навигация">
          {menuItems.map((item) => <SidebarMenuItem key={item.href} item={item} />)}
        </nav>
        <div className="sidebar-theme-switch">
          <ThemeSwitch />
        </div>
      </aside>
    </>
  );
}
