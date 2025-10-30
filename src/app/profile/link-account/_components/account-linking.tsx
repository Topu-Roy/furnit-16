"use client";

import type { auth } from "@/auth/auth";
import { useLinkSocialProviderMutation, useUnlinkSocialProviderMutation } from "@/auth/hooks/mutations";
import { SUPPORTED_OAUTH_PROVIDER_DETAILS, SUPPORTED_OAUTH_PROVIDERS } from "@/auth/o-auth-providers";
import type { SupportedOAuthProvider } from "@/auth/o-auth-providers";
import { Link2, Plus, Shield, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";

type Account = Awaited<ReturnType<typeof auth.api.listUserAccounts>>[number];

export function AccountLinking({ currentAccounts }: { currentAccounts: Account[] }) {
  const linkedProviders = currentAccounts.map(acc => acc.providerId);
  const availableProviders = SUPPORTED_OAUTH_PROVIDERS.filter(provider => !linkedProviders.includes(provider));

  return (
    <div className="bg-background min-h-screen">
      {/* Page Header */}
      <div className="border-border border-b">
        <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
          <div>
            <h1 className="text-foreground text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
              Linked Providers
            </h1>
            <p className="text-muted-foreground mt-1 text-sm text-pretty">Manage your connected providers</p>
          </div>
        </div>
      </div>

      {/* Page Content */}
      <div className="mx-auto max-w-4xl p-6">
        <div className="space-y-8">
          {/* Linked Accounts Section */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold">Connected Providers</h2>
                <p className="text-muted-foreground text-sm">Providers you&apos;ve linked for sign-in</p>
              </div>
              <Badge variant="secondary" className="font-normal">
                {linkedProviders.length} linked
              </Badge>
            </div>

            {currentAccounts.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-lg border border-dashed py-12 text-center">
                <div className="bg-muted flex size-12 items-center justify-center rounded-full">
                  <Link2 className="text-muted-foreground size-6" />
                </div>
                <h3 className="mt-4 font-medium">No linked providers</h3>
                <p className="text-muted-foreground mt-1 text-sm">Link a provider below to get started</p>
              </div>
            ) : (
              <div className="space-y-3">
                {currentAccounts.map(account => (
                  <AccountCard
                    key={account.id}
                    provider={account.providerId as SupportedOAuthProvider}
                    account={account}
                  />
                ))}
              </div>
            )}
          </section>

          {availableProviders.length > 0 && (
            <>
              <Separator />

              {/* Available Providers Section */}
              <section className="space-y-4">
                <div>
                  <h2 className="text-lg font-semibold">Available Providers</h2>
                  <p className="text-muted-foreground text-sm">Link additional providers for easier sign-in</p>
                </div>

                <div className="space-y-3">
                  {availableProviders.map(provider => (
                    <AccountCard key={provider} provider={provider} />
                  ))}
                </div>
              </section>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function AccountCard({ provider, account }: { provider: SupportedOAuthProvider; account?: Account }) {
  const router = useRouter();
  const { mutate: mutateLinkAccount, isPending: isLinkingPending } = useLinkSocialProviderMutation();
  const { mutate: mutateUnlinkAccount, isPending: isUnlinkingPending } = useUnlinkSocialProviderMutation();

  const providerDetails = SUPPORTED_OAUTH_PROVIDER_DETAILS[provider] ?? {
    name: provider,
    Icon: Shield,
  };

  function handleLinkAccount() {
    if (account == null) {
      toast.error("Account not found");

      return;
    }

    mutateLinkAccount(
      {
        provider: provider,
      },
      {
        onSuccess: () => {
          router.refresh();
          toast.success(`Successfully linked ${providerDetails.name}`);
        },
        onError: error => {
          toast.error(error.message ?? `Failed to link ${providerDetails.name}`);
        },
      }
    );
  }

  function handleUnlinkAccount() {
    if (account == null) {
      toast.error("Account not found");

      return;
    }

    mutateUnlinkAccount(
      {
        accountId: account.accountId,
        providerId: provider,
      },
      {
        onSuccess: () => {
          router.refresh();
          toast.success(`Successfully unlinked ${providerDetails.name}`);
        },
        onError: error => {
          toast.error(error.message ?? `Failed to unlink ${providerDetails.name}`);
        },
      }
    );
  }

  const isLinked = account != null;

  return (
    <div className="bg-card hover:bg-accent/50 flex items-center justify-between rounded-lg border p-4 transition-colors">
      <div className="flex items-center gap-4">
        <div
          className={`flex size-10 items-center justify-center rounded-lg ${isLinked ? "bg-primary/10" : "bg-muted"}`}
        >
          <providerDetails.Icon className={`size-5 ${isLinked ? "text-primary" : "text-muted-foreground"}`} />
        </div>
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <p className="font-medium">{providerDetails.name}</p>
            {isLinked && (
              <Badge variant="secondary" className="text-xs font-normal">
                Linked
              </Badge>
            )}
          </div>
          <p className="text-muted-foreground text-sm">
            {isLinked
              ? `Connected on ${new Date(account.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}`
              : `Connect your ${providerDetails.name} account for easier sign-in`}
          </p>
        </div>
      </div>

      {isLinked ? (
        <Button
          variant="ghost"
          size="sm"
          onClick={handleUnlinkAccount}
          className="text-destructive hover:bg-destructive/10 hover:text-destructive"
        >
          {isUnlinkingPending ? (
            <Spinner />
          ) : (
            <>
              <Trash2 className="size-4" />
              Unlink
            </>
          )}
        </Button>
      ) : (
        <Button variant="outline" size="sm" onClick={handleLinkAccount}>
          {isLinkingPending ? (
            <Spinner />
          ) : (
            <>
              <Plus className="size-4" />
              Link
            </>
          )}
        </Button>
      )}
    </div>
  );
}

export function AccountLinkingSkeleton() {
  return (
    <div className="bg-background min-h-screen">
      {/* Page Header */}
      <div className="border-border border-b">
        <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
          <Skeleton className="h-8 w-40" />
          <Skeleton className="mt-1 h-4 w-56" />
        </div>
      </div>

      {/* Page Content */}
      <div className="mx-auto max-w-4xl p-6">
        <div className="space-y-8">
          {/* Connected Providers Section */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Skeleton className="h-6 w-40" />
                <Skeleton className="h-4 w-48" />
              </div>
              <Skeleton className="h-6 w-16" />
            </div>

            {/* 3 skeleton cards */}
            <div className="space-y-3">
              {Array.from({ length: 2 }).map((_, i) => (
                <div key={i} className="flex items-center justify-between border p-4">
                  <div className="flex items-center gap-4">
                    <Skeleton className="h-10 w-10" />
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <Skeleton className="h-5 w-24" />
                        <Skeleton className="h-5 w-12" />
                      </div>
                      <Skeleton className="h-4 w-64" />
                    </div>
                  </div>
                  <Skeleton className="h-8 w-16" />
                </div>
              ))}
            </div>
          </section>

          {/* Separator */}
          <Skeleton className="h-px w-full" />

          {/* Available Providers Section */}
          <section className="space-y-4">
            <div className="space-y-1">
              <Skeleton className="h-6 w-40" />
              <Skeleton className="h-4 w-56" />
            </div>

            {/* skeleton cards */}
            <div className="space-y-3">
              <div className="flex items-center justify-between border p-4">
                <div className="flex items-center gap-4">
                  <Skeleton className="h-10 w-10" />
                  <div className="space-y-1">
                    <Skeleton className="h-5 w-28" />
                    <Skeleton className="h-4 w-72" />
                  </div>
                </div>
                <Skeleton className="h-8 w-12" />
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
