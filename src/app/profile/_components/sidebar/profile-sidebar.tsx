"use client";

import { ProfileSidebarFooter } from "@/app/profile/_components/sidebar/sidebar-footer";
import { CircleUser, GalleryVerticalEnd, Key, Link2, ShieldPlus } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

export function ProfileSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar collapsible="icon" variant="inset">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <Link href="/">
                <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
                  <GalleryVerticalEnd className="size-4" />
                </div>
                <div className="flex items-center leading-none">
                  <span className="font-medium">Logo</span>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
            <Link href={"/profile"}>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip={"Profile information"} isActive={pathname === "/profile"}>
                  <CircleUser />
                  <span className="font-medium">Profile</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </Link>
          </SidebarMenu>
          <SidebarMenu>
            <Link href={"/profile/link-account"}>
              <SidebarMenuItem>
                <SidebarMenuButton
                  tooltip={"Link another account to your profile"}
                  isActive={pathname === "/profile/link-account"}
                >
                  <Link2 />
                  <span className="font-medium">Link Account</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </Link>
          </SidebarMenu>
          <SidebarMenu>
            <Link href={"/profile/session-management"}>
              <SidebarMenuItem>
                <SidebarMenuButton
                  tooltip={"Manage your active sessions"}
                  isActive={pathname === "/profile/session-management"}
                >
                  <ShieldPlus />
                  <span className="font-medium">Session</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </Link>
          </SidebarMenu>
          <SidebarMenu>
            <Link href={"/profile/passkey-management"}>
              <SidebarMenuItem>
                <SidebarMenuButton
                  tooltip={"Manage your passkeys"}
                  isActive={pathname === "/profile/passkey-management"}
                >
                  <Key />
                  <span className="font-medium">Passkey</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </Link>
          </SidebarMenu>
        </SidebarGroup>
        <SidebarGroup />
      </SidebarContent>
      <SidebarFooter>
        <ProfileSidebarFooter />
      </SidebarFooter>
    </Sidebar>
  );
}
