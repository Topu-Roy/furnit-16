import { AdminSidebar } from "@/app/admin/_components/sidebar/admin-sidebar";
import { AdminSidebarHeader } from "@/app/admin/_components/sidebar/admin-sidebar-header";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

export default function AdminLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <SidebarProvider>
      <AdminSidebar />
      <SidebarInset>
        <AdminSidebarHeader />
        {children}
      </SidebarInset>
    </SidebarProvider>
  );
}
