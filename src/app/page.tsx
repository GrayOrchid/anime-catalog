import { SidebarDynamic } from "@/components/sidebar/sidebar-dynamic";
import { SidebarPlaceholder } from "@/components/sidebar-placeholder/sidebar-placeholder";

export default function Home() {
  return (
    <>
      <SidebarPlaceholder />
      <SidebarDynamic />
      <main className="theme-preview" />
    </>
  );
}
