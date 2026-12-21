import Link from "next/link";
import type { SidebarMenuItemProps } from "./types";

export function SidebarMenuItem({ item }: SidebarMenuItemProps) {
  const Icon = item.icon;
  return (
    <Link className="sidebar-menu-item" href={item.href}>
      <Icon />
      <span>{item.title}</span>
    </Link>
  );
}
