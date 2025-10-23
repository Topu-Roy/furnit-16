import { Suspense } from "react";
import {
  SessionManagement,
  SessionManagementSkeleton,
} from "@/app/profile/session-management/_components/session-management";
import { auth, getServerAuthSession } from "@/auth/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default async function SessionManagementScreen() {
  return (
    <Suspense fallback={<SessionManagementSkeleton />}>
      <AsyncSessionManagement />
    </Suspense>
  );
}

async function AsyncSessionManagement() {
  const session = await getServerAuthSession();
  if (!session) redirect("/auth/sign-in");

  const sessions = await auth.api.listSessions({ headers: await headers() });

  return <SessionManagement sessions={sessions} currentSessionToken={session.session.token} />;
}
