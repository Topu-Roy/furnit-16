"use client";

import { useState } from "react";
import { authClient } from "@/auth/auth-client";
import { useSignOutMutation } from "@/auth/hooks/mutations";
import { LogOut, Settings, User } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Spinner } from "./ui/spinner";

export function ProfileDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const { data: session, isPending } = authClient.useSession();
  const signOutMutation = useSignOutMutation();

  const handleSignout = () => {
    signOutMutation.mutate(undefined, {
      onSuccess: () => setIsOpen(false),
      onError: error => toast.error(error.message ?? "Something went wrong"),
    });
  };

  if (!session && !isPending) {
    return (
      <Link href="/auth/sign-in">
        <Button>Sign in</Button>
      </Link>
    );
  }

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger className="bg-primary text-primary-foreground flex h-10 w-10 items-center justify-center rounded-full font-semibold transition-opacity hover:opacity-90">
        <User className="h-4 w-4" />
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuGroup className="p-2">
          <p className="text-foreground text-sm font-semibold">{session?.user?.name ?? "User"}</p>
          <p className="text-muted-foreground text-xs">{session?.user?.email ?? "user@example.com"}</p>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <Link href="/profile">
            <DropdownMenuItem className="flex items-center gap-4">
              <User className="h-4 w-4" />
              My Profile
            </DropdownMenuItem>
          </Link>
          <Link href="/">
            <DropdownMenuItem className="flex items-center gap-4">
              <Settings className="h-4 w-4" />
              Settings
            </DropdownMenuItem>
          </Link>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleSignout} variant="destructive" className="flex items-center gap-4">
          {signOutMutation.isPending ? (
            <Spinner />
          ) : (
            <>
              <LogOut className="h-4 w-4" />
              Logout
            </>
          )}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
