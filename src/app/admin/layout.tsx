import { Suspense } from "react";
import { AdminSidebar } from "@/app/admin/_components/admin-sidebar";
import { AdminSidebarHeader } from "@/app/admin/_components/admin-sidebar-header";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

export default function AdminLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <Suspense>
      <SidebarProvider>
        <AdminSidebar />
        <SidebarInset>
          <AdminSidebarHeader />
          {children}
        </SidebarInset>
      </SidebarProvider>
    </Suspense>
  );
}
