import { ThemeSwitch } from "@/components/switch-theme/ui/theme-switch";
import { SidebarMenuItem } from "./sidebar-menu-item";
import type { SidebarPanelProps } from "./types";

export function SidebarPanel({ menuItems }: SidebarPanelProps) {
  return (
    <>
      <nav className="sidebar-navigation" aria-label="Основная навигация">
        {menuItems.map((item) => <SidebarMenuItem key={item.href} item={item} />)}
      </nav>
      <div className="sidebar-theme-switch">
        <ThemeSwitch />
      </div>
    </>
  );
}
