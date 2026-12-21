import type { MenuItem } from "../model/types";

export type SidebarTriggerProps = {
  expanded: boolean;
  controls: string;
  onClick: () => void;
};

export type SidebarPanelProps = {
  menuItems: MenuItem[];
};

export type SidebarMenuItemProps = { item: MenuItem };
