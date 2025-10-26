"use client";

import { ActionButton } from "@/app/admin/user/_components/action-button";
import { authClient } from "@/auth/auth-client";
import { MoreHorizontal } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { adminFunctions } from "./admin-functions";

type Props = {
  isBanned: boolean;
  userId: string;
  role: "user" | "admin";
};

const copyToClipboard = async (text: string, successMessage: string) => {
  try {
    await navigator.clipboard.writeText(text);
    toast.success(successMessage);
  } catch (err) {
    toast.error(err instanceof Error ? err.message : "Failed to copy text");
  }
};

export function UserDataTableActions({ isBanned, role, userId }: Props) {
  const { refetch } = authClient.useSession();
  const router = useRouter();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild className="flex w-full items-center justify-center">
        <Button variant="ghost" size={"icon"} className="mx-auto">
          <span className="sr-only">Open menu</span>
          <MoreHorizontal />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="space-y-1">
        <DropdownMenuLabel>Actions</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onSelect={() => {
            void copyToClipboard(userId, "UserID copied to clipboard");
          }}
        >
          Copy id
        </DropdownMenuItem>
        {role === "admin" ? (
          <ActionButton
            showConfirmationModal={true}
            confirmationModalDescription="Make this user a regular user?"
            confirmationModalTitle="Please confirm to make this user a regular user."
            actionFn={() =>
              adminFunctions.setRole({
                role: "user",
                router,
                userId,
              })
            }
          >
            Remove admin
          </ActionButton>
        ) : (
          <ActionButton
            showConfirmationModal={true}
            confirmationModalDescription="Make this user admin?"
            confirmationModalTitle="Please confirm to make this user admin."
            actionFn={() =>
              adminFunctions.setRole({
                role: "admin",
                router,
                userId,
              })
            }
          >
            Make admin
          </ActionButton>
        )}
        {isBanned ? (
          <ActionButton
            showConfirmationModal={true}
            confirmationModalDescription="Unban this user?"
            confirmationModalTitle="Please confirm to unban this user."
            actionFn={() =>
              adminFunctions.unBanUser({
                router,
                userId,
              })
            }
          >
            Unban
          </ActionButton>
        ) : (
          <ActionButton
            showConfirmationModal={true}
            confirmationModalDescription="Ban this user?"
            confirmationModalTitle="Please confirm to ban this user."
            actionFn={() =>
              adminFunctions.banUser({
                router,
                userId,
              })
            }
          >
            Ban
          </ActionButton>
        )}

        <ActionButton
          showConfirmationModal={false}
          actionFn={() =>
            adminFunctions.revokeUserSession({
              router,
              userId,
            })
          }
        >
          Revoke session
        </ActionButton>

        <ActionButton
          showConfirmationModal={false}
          actionFn={() =>
            adminFunctions.impersonateUser({
              router,
              userId,
              refetch,
            })
          }
        >
          Impersonate
        </ActionButton>
        <ActionButton
          showConfirmationModal={true}
          variant="destructive"
          confirmationModalDescription="Remove this user?"
          confirmationModalTitle="Please confirm to remove this user."
          actionFn={() =>
            adminFunctions.removeUser({
              router,
              userId,
            })
          }
        >
          Remove
        </ActionButton>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
