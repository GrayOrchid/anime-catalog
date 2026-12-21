import { SidebarLoader } from "@/components/sidebar-loader/sidebar-loader";
import { SidebarPlaceholder } from "@/components/sidebar-loader/sidebar-placeholder";

export default function Home() {
  return (
    <>
      <SidebarPlaceholder />
      <SidebarLoader />
      <main className="theme-preview" />
    </>
  );
}
