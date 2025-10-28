import { Suspense } from "react";
import { UserDataTable } from "@/app/admin/user/_components/data-table";
import { auth, getServerAuthSession } from "@/auth/auth";
import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { Skeleton } from "@/components/ui/skeleton";

export default async function AdminPage() {
  return (
    <Suspense fallback={<UserManagementSkeleton />}>
      <AsyncUserList />
    </Suspense>
  );
}

async function AsyncUserList() {
  const [session, hasPermission] = await Promise.all([
    getServerAuthSession(),
    auth.api.userHasPermission({
      headers: await headers(),
      body: { permission: { user: ["list"] } },
    }),
  ]);

  if (!session?.user.id) redirect("/auth/sign-in");
  if (!hasPermission.success) notFound();

  return (
    <div className="container mx-auto max-w-7xl py-8">
      {/* Page Header */}
      <div className="py-6">
        <div>
          <h1 className="text-foreground text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
            User Management
          </h1>
          <p className="text-muted-foreground mt-1 text-sm text-pretty">Manage your active users</p>
        </div>
      </div>

      <UserDataTable />
    </div>
  );
}

function UserManagementSkeleton() {
  return (
    <div className="container mx-auto max-w-7xl py-8">
      {/* Page Header */}
      <div className="py-6">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="mt-1 h-4 w-56" />
      </div>

      {/* Toolbar */}
      <div className="flex items-center justify-between py-4">
        <div className="flex max-w-md flex-1 items-center gap-2">
          <Skeleton className="h-10 flex-1" />
          <Skeleton className="h-10 w-24" />
        </div>
        <div className="flex items-center gap-2">
          <Skeleton className="h-10 w-28" />
          <Skeleton className="h-10 w-24" />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden border">
        {/* Header */}
        <div className="flex gap-4 border-b px-4 py-3">
          {Array.from({ length: 7 }).map((_, i) => (
            <Skeleton key={i} className="h-5 flex-1" />
          ))}
        </div>

        {/* Body */}
        <div className="divide-y">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex items-center gap-4 px-4 py-3">
              <Skeleton className="h-4 w-8" />
              <Skeleton className="h-8 w-8 rounded-full" />
              <Skeleton className="h-4 flex-1" />
              <Skeleton className="h-4 flex-1" />
              <Skeleton className="h-6 w-16" />
              <Skeleton className="h-6 w-12" />
              <Skeleton className="h-8 w-20" />
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-end gap-6 py-4">
        <Skeleton className="h-4 w-48" />
        <div className="flex items-center gap-2">
          <Skeleton className="hidden h-8 w-8 lg:flex" />
          <Skeleton className="h-8 w-8" />
          <Skeleton className="h-8 w-8" />
          <Skeleton className="hidden h-8 w-8 lg:flex" />
        </div>
      </div>
    </div>
  );
}
