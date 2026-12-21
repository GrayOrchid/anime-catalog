import type { ComponentType, SVGProps } from "react";

export type SidebarIcon = ComponentType<SVGProps<SVGSVGElement>>;

export type MenuItem = {
  label: string;
  href: string;
  Icon: SidebarIcon;
};
