"use client";

import { authClient } from "@/auth/auth-client";
import { useSignOutMutation } from "@/auth/hooks/mutations";
import { Bell, ChevronLeft, CircleUser, CreditCard, House, LogOut, Sparkles } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { toast } from "sonner";
import { StopImpersonatingButton } from "@/components/StopImpersonatingButton";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Spinner } from "@/components/ui/spinner";

function getPageName(pathname: string): string | null {
  const customPageNames: Record<string, string> = {
    "/admin": "Dashboard",
  };

  // Check if the pathname matches any custom page names
  if (customPageNames[pathname]) {
    return customPageNames[pathname];
  }

  // Handle dynamic routes or nested paths
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length > 0) {
    // Capitalize the last segment
    return segments[segments.length - 1]
      .split("-")
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  }

  return null;
}

export function AdminSidebarHeader() {
  const { data: session } = authClient.useSession();
  const pathname = usePathname();
  const pageName = getPageName(pathname);
  const { mutate, isPending } = useSignOutMutation();
  const router = useRouter();

  function handleClick() {
    mutate(undefined, {
      onSuccess() {
        router.refresh();
      },
      onError(context) {
        toast.error(context.message ?? "Failed to sign out.");
      },
    });
  }

  if (!session?.user?.id) {
    return null;
  }

  return (
    <header className="flex h-(--header-height) shrink-0 items-center gap-2 border-b py-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height)">
      <div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
        <SidebarTrigger className="-ml-1" />
        <Separator orientation="vertical" className="mx-2 data-[orientation=vertical]:h-4" />
        <Button size={"icon"} variant={"ghost"} onClick={() => router.back()}>
          <ChevronLeft />
        </Button>
        <Separator orientation="vertical" className="mx-2 data-[orientation=vertical]:h-4" />
        <h1 className="text-base font-medium">{pageName}</h1>
        <div className="ml-auto flex items-center gap-4">
          <StopImpersonatingButton />
          <Badge variant={"default"}>Admin</Badge>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Avatar className="bg-background outline-accent h-8 w-8 outline-2 outline-offset-1">
                <AvatarImage src={session.user.image ?? ""} alt={session.user.name ?? ""} />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg"
              align="end"
              sideOffset={4}
            >
              <DropdownMenuLabel className="p-0 font-normal">
                <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                  <Avatar className="h-8 w-8 rounded-lg">
                    <AvatarImage src={session.user.image ?? ""} alt={session.user.name} />
                    <AvatarFallback className="rounded-lg">CN</AvatarFallback>
                  </Avatar>
                  <div className="grid flex-1 text-left text-sm leading-tight">
                    <span className="truncate font-medium">{session.user.name}</span>
                    <span className="truncate text-xs">{session.user.email}</span>
                  </div>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <Link href={"/"}>
                  <DropdownMenuItem>
                    <House />
                    Home
                  </DropdownMenuItem>
                </Link>
                <Link href={"/admin/user"}>
                  <DropdownMenuItem>
                    <CircleUser />
                    Dashboard
                  </DropdownMenuItem>
                </Link>
                <Link href={"/profile"}>
                  <DropdownMenuItem>
                    <CircleUser />
                    Profile
                  </DropdownMenuItem>
                </Link>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem>
                  <Sparkles />
                  Upgrade to Pro
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <CreditCard />
                  Billing
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Bell />
                  Notifications
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuItem variant="destructive" onClick={handleClick} disabled={isPending}>
                {isPending ? (
                  <Spinner />
                ) : (
                  <>
                    <LogOut />
                    Log out
                  </>
                )}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
