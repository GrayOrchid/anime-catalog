import { ThemeSwitch } from "@/components/switch-theme/ui/theme-switch";
import { SidebarMenuItem } from "./sidebar-menu-item";
import type { MenuItem } from "../model/types";

type SidebarPanelProps = { id: string; menuItems: MenuItem[] };

export function SidebarPanel({ id, menuItems }: SidebarPanelProps) {
  return (
    <>
      <div className="sidebar-backdrop" aria-hidden="true" />
      <aside className="sidebar-panel" id={id}>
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
