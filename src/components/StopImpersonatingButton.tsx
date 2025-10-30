"use client";

import { useMutation } from "@tanstack/react-query";
import { authClient } from "@/auth/auth-client";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

export function StopImpersonatingButton() {
  const { data, refetch } = authClient.useSession();
  const router = useRouter();
  const { mutate, isPending } = useMutation({
    mutationFn: () => authClient.admin.stopImpersonating(),
  });

  if (!data?.session.impersonatedBy) return null;

  function stopImpersonatingUser() {
    mutate(undefined, {
      onSuccess() {
        refetch();
        router.push("/admin/user");
      },
      onError(context) {
        toast.error(context.message ?? "Failed to stop impersonating the user.");
      },
    });
  }

  return (
    <Button onClick={stopImpersonatingUser} variant={"outline"} disabled={isPending}>
      {isPending ? <Spinner /> : "Stop Impersonating"}
    </Button>
  );
}
