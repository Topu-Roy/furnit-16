import { ProfileSidebar } from "@/app/profile/_components/sidebar/profile-sidebar";
import { ProfileSidebarHeader } from "@/app/profile/_components/sidebar/sidebar-header";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

export default function ProfileLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <SidebarProvider>
      <ProfileSidebar />
      <SidebarInset>
        <ProfileSidebarHeader />
        {children}
      </SidebarInset>
    </SidebarProvider>
  );
}
