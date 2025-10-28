import { Suspense } from "react";
import { getServerAuthSession } from "@/auth/auth";
import { redirect } from "next/navigation";
import { Skeleton } from "@/components/ui/skeleton";

export default async function AuthLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <Suspense fallback={<AuthSkeleton />}>
      <CheckAuth>{children}</CheckAuth>
    </Suspense>
  );
}

async function CheckAuth({ children }: Readonly<{ children: React.ReactNode }>) {
  const session = await getServerAuthSession();
  if (session?.user.id) redirect("/");

  return <>{children}</>;
}

function AuthSkeleton() {
  return (
    <div className="container mx-auto flex min-h-screen items-center justify-center">
      <div className="w-full max-w-lg space-y-6 border p-6">
        {/* CardHeader */}
        <div className="space-y-2">
          <Skeleton className="h-7 w-40" />
          <Skeleton className="h-4 w-56" />
        </div>

        {/* Form */}
        <div className="space-y-8">
          {/* Email field */}
          <div className="space-y-2">
            <Skeleton className="h-4 w-16" />
            <div className="flex">
              <Skeleton className="h-10 flex-1" />
              <Skeleton className="ml-2 h-10 w-10" />
            </div>
          </div>

          {/* Password field */}
          <div className="space-y-2">
            <Skeleton className="h-4 w-20" />
            <div className="flex">
              <Skeleton className="h-10 flex-1" />
              <Skeleton className="ml-2 h-10 w-10" />
              <Skeleton className="ml-2 h-10 w-10" />
            </div>
          </div>

          {/* Buttons */}
          <div className="w-full space-y-3">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
          </div>
        </div>

        {/* CardFooter */}
        <div className="w-full text-center">
          <Skeleton className="mx-auto h-4 w-64" />
        </div>
      </div>
    </div>
  );
}
