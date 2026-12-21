import Link from "next/link";
import type { MenuItem } from "../model/types";

export function SidebarMenuItem({ item }: { item: MenuItem }) {
  const { Icon } = item;
  return (
    <Link className="sidebar-menu-item" href={item.href}>
      <Icon />
      <span>{item.label}</span>
    </Link>
  );
}
