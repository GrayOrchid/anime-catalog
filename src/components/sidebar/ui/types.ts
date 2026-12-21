import type { MenuItem } from "../model/types";

export type SidebarTriggerProps = {
  expanded: boolean;
  controls: string;
  onClick: () => void;
};

export type SidebarPanelProps = {
  id: string;
  menuItems: MenuItem[];
  closing: boolean;
  onBackdropClick: () => void;
  onExitAnimationEnd: (animationName: string) => void;
};

export type SidebarMenuItemProps = { item: MenuItem };
