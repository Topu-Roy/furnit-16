import { Suspense } from "react";
import { ConfirmAccountDeletion } from "@/app/profile/delete-account/_components/confirm-account-deletion";
import { getServerAuthSession } from "@/auth/auth";
import { AlertTriangle, Database, Key, Link2, MessageSquare, ShieldAlert, Trash2, UserX } from "lucide-react";
import { redirect } from "next/navigation";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";

export default async function DeleteAccountScreen() {
  return (
    <Suspense fallback={<DeleteAccountSkeleton />}>
      <AsyncDeleteAccount />
    </Suspense>
  );
}

async function AsyncDeleteAccount() {
  const session = await getServerAuthSession();

  if (!session) redirect("/auth/sign-in");

  return (
    <div className="bg-background min-h-screen">
      {/* Page Header */}
      <div className="border-border bg-destructive/5 border-b">
        <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-start gap-4">
            <div className="bg-destructive/10 border-destructive/20 rounded-lg border p-2.5">
              <Trash2 className="text-destructive h-6 w-6" />
            </div>
            <div>
              <h1 className="text-destructive text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
                Delete Account
              </h1>
              <p className="text-muted-foreground mt-1 text-sm text-pretty">
                Permanently delete your account and all associated data
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Page Content */}
      <div className="mx-auto max-w-4xl space-y-8 p-6">
        {/* Warning Alert Section */}
        <section>
          <Alert variant="destructive" className="border-destructive">
            <ShieldAlert className="h-5 w-5" />
            <AlertTitle className="text-lg font-semibold">Critical Warning</AlertTitle>
            <AlertDescription className="mt-2 text-base">
              This action cannot be undone. This will permanently delete your account, remove all your data, and
              disconnect all linked services. Please proceed with caution.
            </AlertDescription>
          </Alert>
        </section>

        <Separator />

        {/* What will be deleted section */}
        <section>
          <div className="mb-4 flex items-center gap-2">
            <div className="bg-destructive/10 border-destructive/20 flex items-center justify-center rounded-lg border p-2.5">
              <AlertTriangle className="text-destructive size-5" />
            </div>
            <div>
              <h2 className="text-lg font-semibold">What will be deleted</h2>
              <p className="text-muted-foreground text-sm">
                All of the following data will be permanently removed
              </p>
            </div>
          </div>

          <div className="grid gap-3">
            <div className="bg-muted/50 border-border hover:bg-muted/70 flex items-start gap-3 rounded-lg border p-4 transition-colors">
              <UserX className="text-muted-foreground mt-0.5 h-5 w-5 flex-shrink-0" />
              <div>
                <p className="text-sm font-medium">Profile & Personal Data</p>
                <p className="text-muted-foreground mt-0.5 text-xs">All your personal information and settings</p>
              </div>
            </div>

            <div className="bg-muted/50 border-border hover:bg-muted/70 flex items-start gap-3 rounded-lg border p-4 transition-colors">
              <MessageSquare className="text-muted-foreground mt-0.5 h-5 w-5 flex-shrink-0" />
              <div>
                <p className="text-sm font-medium">Posts & Comments</p>
                <p className="text-muted-foreground mt-0.5 text-xs">All content you&apos;ve created or shared</p>
              </div>
            </div>

            <div className="bg-muted/50 border-border hover:bg-muted/70 flex items-start gap-3 rounded-lg border p-4 transition-colors">
              <Link2 className="text-muted-foreground mt-0.5 h-5 w-5 flex-shrink-0" />
              <div>
                <p className="text-sm font-medium">Connected Accounts</p>
                <p className="text-muted-foreground mt-0.5 text-xs">
                  Third-party integrations and linked services
                </p>
              </div>
            </div>

            <div className="bg-muted/50 border-border hover:bg-muted/70 flex items-start gap-3 rounded-lg border p-4 transition-colors">
              <Database className="text-muted-foreground mt-0.5 h-5 w-5 flex-shrink-0" />
              <div>
                <p className="text-sm font-medium">Sessions & Tokens</p>
                <p className="text-muted-foreground mt-0.5 text-xs">Active sessions and authentication data</p>
              </div>
            </div>

            <div className="bg-muted/50 border-border hover:bg-muted/70 flex items-start gap-3 rounded-lg border p-4 transition-colors">
              <Key className="text-muted-foreground mt-0.5 h-5 w-5 flex-shrink-0" />
              <div>
                <p className="text-sm font-medium">Security Settings</p>
                <p className="text-muted-foreground mt-0.5 text-xs">Passkeys, 2FA, and security preferences</p>
              </div>
            </div>
          </div>
        </section>

        <Separator />

        <ConfirmAccountDeletion />
      </div>
    </div>
  );
}

function DeleteAccountSkeleton() {
  return (
    <div className="bg-background min-h-screen">
      {/* Page Header */}
      <div className="border-border border-b">
        <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-start gap-4">
            <Skeleton className="h-12 w-12" />
            <div>
              <Skeleton className="h-8 w-40" />
              <Skeleton className="mt-1 h-4 w-64" />
            </div>
          </div>
        </div>
      </div>

      {/* Page Content */}
      <div className="mx-auto max-w-4xl space-y-8 p-6">
        {/* Warning Alert */}
        <section>
          <div className="border-destructive/30 bg-destructive/5 flex items-start gap-3 border p-4">
            <Skeleton className="h-5 w-5" />
            <div className="space-y-1">
              <Skeleton className="h-6 w-48" />
              <Skeleton className="h-4 w-full" />
            </div>
          </div>
        </section>

        <Skeleton className="h-px w-full" />

        {/* What will be deleted */}
        <section>
          <div className="mb-4 flex items-start gap-2">
            <Skeleton className="h-10 w-10" />
            <div>
              <Skeleton className="h-6 w-48" />
              <Skeleton className="mt-1 h-4 w-64" />
            </div>
          </div>

          <div className="grid gap-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="flex items-start gap-3 border p-4">
                <Skeleton className="mt-0.5 h-5 w-5 flex-shrink-0" />
                <div>
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="mt-0.5 h-3 w-56" />
                </div>
              </div>
            ))}
          </div>
        </section>

        <Skeleton className="h-px w-full" />

        {/* Confirm Deletion */}
        <section>
          <div className="mb-4 flex items-start gap-2">
            <Skeleton className="h-10 w-10" />
            <div>
              <Skeleton className="h-6 w-40" />
              <Skeleton className="mt-1 h-4 w-56" />
            </div>
          </div>

          <div className="space-y-4">
            {/* Input */}
            <div className="space-y-2">
              <Skeleton className="h-4 w-48" />
              <Skeleton className="h-10 w-full" />
            </div>

            {/* Checkbox */}
            <div className="flex items-start gap-3 border p-4">
              <Skeleton className="mt-0.5 h-4 w-4" />
              <div className="space-y-1">
                <Skeleton className="h-4 w-64" />
                <Skeleton className="h-3 w-80" />
              </div>
            </div>

            <Skeleton className="h-10 w-full" />
          </div>
        </section>
      </div>
    </div>
  );
}
