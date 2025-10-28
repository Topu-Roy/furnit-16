import { Suspense } from "react";
import {
  PasskeyManagement,
  PasskeysSkeleton,
} from "@/app/profile/passkey-management/_components/passkey-management";
import { auth, getServerAuthSession } from "@/auth/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default async function PasskeyManagementScreen() {
  return (
    <Suspense fallback={<PasskeysSkeleton />}>
      <AsyncPasskey />
    </Suspense>
  );
}

async function AsyncPasskey() {
  const session = await getServerAuthSession();
  if (!session) redirect("/auth/sign-in");

  const passkeys = await auth.api.listPasskeys({ headers: await headers() });

  return <PasskeyManagement passkeys={passkeys} />;
}
