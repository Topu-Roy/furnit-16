"use client";

import { useState, type ReactNode } from "react";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { Spinner } from "@/components/ui/spinner";

type ActionButtonProps = {
  children: ReactNode;
  showConfirmationModal: boolean;
  confirmationModalDescription?: string;
  confirmationModalTitle?: string;
  actionFn: () => Promise<void>;
  className?: string;
  variant?: "destructive" | "default";
};

export function ActionButton({
  children,
  showConfirmationModal,
  confirmationModalDescription,
  confirmationModalTitle,
  variant = "default",
  actionFn,
  className,
}: ActionButtonProps) {
  const [Open, setOpen] = useState(false);
  const router = useRouter();
  const { mutate, isPending } = useMutation({
    mutationFn: actionFn,
  });

  function handleClick() {
    mutate(undefined, {
      onSuccess() {
        toast.success("Action performed successfully.");
        setOpen(false);
        router.refresh();
      },
      onError(context) {
        toast.error(context.message ?? "Failed to perform action.");
        setOpen(false);
      },
    });
  }

  if (showConfirmationModal) {
    return (
      <Dialog open={Open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <DropdownMenuItem
            onSelect={e => {
              e.preventDefault();
              setOpen(true);
            }}
            variant={variant}
            className={cn("p-2", className)}
          >
            {children}
          </DropdownMenuItem>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{confirmationModalTitle}</DialogTitle>
            <DialogDescription>{confirmationModalDescription}</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant={"outline"} onClick={() => setOpen(false)} disabled={isPending}>
              Cancel
            </Button>
            <Button
              variant={variant === "destructive" ? "destructive" : "default"}
              onClick={e => {
                e.stopPropagation();
                handleClick();
              }}
              disabled={isPending}
            >
              {isPending ? <Spinner /> : "Confirm"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <DropdownMenuItem
      variant={variant}
      onClick={e => {
        e.preventDefault();
        e.stopPropagation();
        handleClick();
      }}
      className={cn(className)}
      disabled={isPending}
    >
      {isPending ? <Spinner /> : children}
    </DropdownMenuItem>
  );
}
