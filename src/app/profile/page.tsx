import { Suspense } from "react";
import { auth, getServerAuthSession } from "@/auth/auth";
import { Calendar, Edit, Github, Globe, Key, Link2, Mail, Shield, ShieldPlus } from "lucide-react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

export default async function Profile() {
  return (
    <Suspense fallback={<ProfileSkeleton />}>
      <AsyncProfile />
    </Suspense>
  );
}

async function AsyncProfile() {
  const session = await getServerAuthSession();

  if (!session) redirect("/auth/sign-in");

  const [passkeys, accounts, sessions] = await Promise.all([
    auth.api.listPasskeys({ headers: await headers() }),
    auth.api.listUserAccounts({ headers: await headers() }),
    auth.api.listSessions({ headers: await headers() }),
  ]);

  return (
    <div className="bg-background">
      {/* Page Header */}
      <div className="border-border border-b">
        <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-foreground text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
                Profile
              </h1>
              <p className="text-muted-foreground mt-1 text-sm text-pretty">
                Manage your account information and preferences
              </p>
            </div>
            <Button variant="outline" size="default" className="hidden bg-transparent sm:flex">
              <Edit className="mr-2 h-4 w-4" />
              Edit Profile
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="space-y-8">
          {/* Profile Overview Section */}
          <section className="space-y-6">
            <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
              <Avatar className="border-border h-24 w-24 border-2 sm:h-28 sm:w-28">
                <AvatarImage src={session.user.image ?? "/api/placeholder/150/150"} alt={session.user.name} />
                <AvatarFallback className="bg-muted text-muted-foreground text-xl font-medium sm:text-2xl">
                  {session.user.name
                    .split(" ")
                    .map(n => n[0])
                    .join("")
                    .toUpperCase()}
                </AvatarFallback>
              </Avatar>

              <div className="flex-1 space-y-1 text-center sm:text-left">
                <h2 className="text-foreground text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
                  {session.user.name}
                </h2>
                <p className="text-muted-foreground text-sm text-pretty">
                  Member since{" "}
                  {session.user.createdAt
                    ? new Date(session.user.createdAt).toLocaleDateString("en-US", {
                        month: "long",
                        year: "numeric",
                      })
                    : "Unknown"}
                </p>
              </div>
            </div>

            {/* Mobile Edit Button */}
            <Button variant="outline" size="default" className="w-full bg-transparent sm:hidden">
              <Edit className="mr-2 h-4 w-4" />
              Edit Profile
            </Button>
          </section>

          <Separator className="bg-border" />

          {/* Account Information Section */}
          <section className="space-y-6">
            <h3 className="text-foreground text-lg font-medium">Account Information</h3>

            <div className="grid gap-6 sm:grid-cols-2">
              {/* Email */}
              <div className="border-border bg-card space-y-3 rounded-lg border p-4">
                <div className="text-muted-foreground flex items-center gap-2 text-sm font-medium">
                  <Mail className="h-4 w-4" />
                  <span>Email Address</span>
                </div>
                <p className="text-foreground text-base text-pretty">{session.user.email}</p>
              </div>

              {/* Join Date */}
              <div className="border-border bg-card space-y-3 rounded-lg border p-4">
                <div className="text-muted-foreground flex items-center gap-2 text-sm font-medium">
                  <Calendar className="h-4 w-4" />
                  <span>Member Since</span>
                </div>
                <p className="text-foreground text-base">
                  {session.user.createdAt
                    ? new Date(session.user.createdAt).toLocaleDateString("en-US", {
                        month: "long",
                        day: "numeric",
                        year: "numeric",
                      })
                    : "Unknown"}
                </p>
              </div>
            </div>
          </section>

          <Separator className="bg-border" />

          {/* Security Section */}
          <section className="space-y-6">
            <h3 className="text-foreground text-lg font-medium">Security</h3>

            <div className="border-border bg-card flex items-center gap-3 rounded-lg border p-4">
              <div className="bg-muted flex h-10 w-10 items-center justify-center rounded-full">
                <Shield className="text-muted-foreground h-5 w-5" />
              </div>
              <div className="flex-1">
                <p className="text-foreground text-sm font-medium">
                  {session.user.emailVerified ? "Email Verified" : "Email Verification Pending"}
                </p>
                <p className="text-muted-foreground text-sm">
                  {session.user.emailVerified
                    ? "Your email address has been verified and your account is secure"
                    : "Please verify your email address to secure your account"}
                </p>
              </div>
            </div>
          </section>

          {/* Miscellaneous Section */}
          <section className="space-y-6">
            <h3 className="text-foreground text-lg font-medium">Miscellaneous</h3>
            <div className="grid gap-4 md:grid-cols-3">
              {/* Passkeys Card */}
              <div className="border-border bg-card hover:bg-accent/50 flex items-center gap-4 rounded-lg border p-4 transition-colors">
                <div className="bg-primary/10 text-primary flex size-16 items-center justify-center rounded-lg">
                  <Key className="size-8" />
                </div>
                <div className="flex flex-col">
                  <span className="text-muted-foreground text-sm font-medium">Passkeys</span>
                  <span className="text-foreground text-lg font-semibold">{passkeys.length}</span>
                </div>
              </div>

              {/* Active Sessions Card */}
              <div className="border-border bg-card hover:bg-accent/50 flex items-center gap-4 rounded-lg border p-4 transition-colors">
                <div className="bg-primary/10 text-primary flex size-16 items-center justify-center rounded-lg">
                  <ShieldPlus className="size-8" />
                </div>
                <div className="flex flex-col">
                  <span className="text-muted-foreground text-sm font-medium">Active Sessions</span>
                  <span className="text-foreground text-lg font-semibold">{sessions.length}</span>
                </div>
              </div>

              {/* Linked Accounts Card */}
              <div className="border-border bg-card hover:bg-accent/50 flex items-center gap-4 rounded-lg border p-4 transition-colors">
                <div className="bg-primary/10 text-primary flex size-16 items-center justify-center rounded-lg">
                  <Link2 className="size-8" />
                </div>
                <div className="flex h-full flex-col justify-start gap-2">
                  <span className="text-muted-foreground text-sm font-medium">Linked Accounts</span>
                  <div className="text-foreground">
                    {accounts.map(provider => (
                      <Tooltip key={provider.id}>
                        <TooltipTrigger asChild>
                          <div className="bg-primary/10 text-muted-foreground flex size-8 items-center justify-center rounded-lg">
                            {provider.providerId === "credential" ? <Mail size={18} /> : null}
                            {provider.providerId === "github" ? <Github size={18} /> : null}
                            {provider.providerId === "google" ? <Globe size={18} /> : null}
                          </div>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>{provider.providerId}</p>
                        </TooltipContent>
                      </Tooltip>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

function ProfileSkeleton() {
  return (
    <div className="bg-background">
      {/* Page Header */}
      <div className="border-border border-b">
        <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <Skeleton className="h-8 w-24" />
              <Skeleton className="mt-1 h-4 w-64" />
            </div>
            <Skeleton className="hidden h-10 w-32 sm:flex" />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="space-y-8">
          {/* Profile Overview */}
          <section className="space-y-6">
            <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
              <Skeleton className="h-24 w-24 sm:h-28 sm:w-28" />
              <div className="flex-1 space-y-1 text-center sm:text-left">
                <Skeleton className="h-8 w-48" />
                <Skeleton className="h-4 w-56" />
              </div>
            </div>
            <Skeleton className="h-10 w-full sm:hidden" />
          </section>

          <Skeleton className="h-px w-full" />

          {/* Account Information */}
          <section className="space-y-6">
            <Skeleton className="h-6 w-48" />
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="space-y-3 border p-4">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-5 w-56" />
              </div>
              <div className="space-y-3 border p-4">
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-5 w-48" />
              </div>
            </div>
          </section>

          <Skeleton className="h-px w-full" />

          {/* Security */}
          <section className="space-y-6">
            <Skeleton className="h-6 w-24" />
            <div className="flex items-center gap-3 border p-4">
              <Skeleton className="h-10 w-10" />
              <div className="flex-1 space-y-1">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-4 w-64" />
              </div>
            </div>
          </section>

          {/* Miscellaneous */}
          <section className="space-y-6">
            <Skeleton className="h-6 w-32" />
            <div className="grid gap-4 md:grid-cols-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="flex items-center gap-4 border p-4">
                  <Skeleton className="h-16 w-16" />
                  <div className="flex flex-col">
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="mt-1 h-6 w-12" />
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
