import { Suspense } from "react";
import { AccountLinking, AccountLinkingSkeleton } from "@/app/profile/link-account/_components/account-linking";
import { auth, getServerAuthSession } from "@/auth/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default async function LinkAccount() {
  return (
    <Suspense fallback={<AccountLinkingSkeleton />}>
      <AsyncLinkedAccount />
    </Suspense>
  );
}

async function AsyncLinkedAccount() {
  const session = await getServerAuthSession();
  if (!session) redirect("/auth/sign-in");

  const accounts = await auth.api.listUserAccounts({ headers: await headers() });
  const nonCredentialAccounts = accounts.filter(a => a.providerId !== "credential");

  return <AccountLinking currentAccounts={nonCredentialAccounts} />;
}
