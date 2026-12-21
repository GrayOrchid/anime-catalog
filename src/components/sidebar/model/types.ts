import type { ComponentType, SVGProps } from "react";

export type SidebarIcon = ComponentType<SVGProps<SVGSVGElement>>;

export type MenuItem = {
  title: string;
  href: string;
  icon: SidebarIcon;
};
