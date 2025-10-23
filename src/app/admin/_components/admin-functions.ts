import { authClient } from "@/auth/auth-client";
import { type SessionQueryParams } from "better-auth";
import { type AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { toast } from "sonner";

export const adminFunctions = {
  setRole: async ({
    role,
    router,
    userId,
  }: {
    role: "admin" | "user";
    userId: string;
    router: AppRouterInstance;
  }) => {
    await authClient.admin.setRole(
      {
        userId,
        role,
      },
      {
        onSuccess() {
          toast.success("Successfully updated role.");
          router.refresh();
        },
        onError(context) {
          toast.error(context.error.message ?? "Failed to updated role.");
        },
      }
    );
  },
  banUser: async ({ router, userId }: { userId: string; router: AppRouterInstance }) => {
    await authClient.admin.banUser(
      {
        userId,
      },
      {
        onSuccess() {
          toast.success("Successfully banned the user.");
          router.refresh();
        },
        onError(context) {
          toast.error(context.error.message ?? "Failed to ban the user.");
        },
      }
    );
  },
  unBanUser: async ({ router, userId }: { userId: string; router: AppRouterInstance }) => {
    await authClient.admin.unbanUser(
      {
        userId,
      },
      {
        onSuccess() {
          toast.success("Successfully unbanned the user.");
          router.refresh();
        },
        onError(context) {
          toast.error(context.error.message ?? "Failed to unban the user.");
        },
      }
    );
  },
  revokeUserSession: async ({ router, userId }: { userId: string; router: AppRouterInstance }) => {
    await authClient.admin.revokeUserSessions(
      {
        userId,
      },
      {
        onSuccess() {
          toast.success("Revoked user session.");
          router.refresh();
        },
        onError(context) {
          toast.error(context.error.message ?? "Failed to revoke user session.");
        },
      }
    );
  },
  impersonateUser: async ({
    router,
    userId,
    refetch,
  }: {
    userId: string;
    router: AppRouterInstance;
    refetch: (queryParams?: { query?: SessionQueryParams | undefined } | undefined) => void;
  }) => {
    await authClient.admin.impersonateUser(
      {
        userId,
      },
      {
        onSuccess() {
          refetch();
          router.push("/");
        },
        onError(context) {
          toast.error(context.error.message ?? "Failed to impersonate the user.");
        },
      }
    );
  },
  removeUser: async ({ router, userId }: { userId: string; router: AppRouterInstance }) => {
    await authClient.admin.removeUser(
      {
        userId,
      },
      {
        onSuccess() {
          toast.success("Successfully removed the user.");
          router.refresh();
        },
        onError(context) {
          toast.error(context.error.message ?? "Failed to remove user.");
        },
      }
    );
  },
};
