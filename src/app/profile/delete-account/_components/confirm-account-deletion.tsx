"use client";

import { useState } from "react";
import { useForm } from "@tanstack/react-form";
import { useDeleteUserMutation } from "@/auth/hooks/mutations";
import { FileText } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { boolean, object, string } from "zod/v4";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Field, FieldContent, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Spinner } from "@/components/ui/spinner";

const confirmSchema = object({
  confirmationInput: string()
    .min(1, { message: "Please type the text 'DELETE MY ACCOUNT' to confirm." })
    .refine(val => val === "DELETE MY ACCOUNT", {
      message: "Please type the text 'DELETE MY ACCOUNT' to confirm.",
    }),
  confirmDelete: boolean().refine(val => val === true, {
    message: "You must confirm the deletion.",
  }),
});

export function ConfirmAccountDeletion() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const { mutate, isPending } = useDeleteUserMutation();

  const form = useForm({
    defaultValues: {
      confirmationInput: "",
      confirmDelete: false,
    },
    validators: {
      onChange: confirmSchema,
      onSubmit: confirmSchema,
    },
    onSubmit: ({ value }) => {
      if (!value.confirmDelete) {
        toast.error("You must confirm the deletion.");
        return;
      }

      setOpen(true);
    },
  });

  function handleClick() {
    mutate(
      { callbackURL: "/" },
      {
        onSuccess() {
          toast.success("Successfully deleted account.");
          setOpen(false);
          router.push("/");
        },
        onError(context) {
          setOpen(false);
          toast.error(context.message ?? "Failed to delete account.");
        },
      }
    );
  }

  return (
    <>
      <section>
        <div className="mb-4 flex items-center gap-2">
          <div className="bg-card-foreground/10 border-card-foreground/20 flex items-center justify-center rounded-lg border p-2.5">
            <FileText className="text-muted-foreground size-5" />
          </div>
          <div>
            <h2 className="text-lg font-semibold">Confirm Deletion</h2>
            <p className="text-muted-foreground text-sm">Verify your identity to proceed with account deletion</p>
          </div>
        </div>

        <form
          onSubmit={e => {
            e.preventDefault();
            void form.handleSubmit();
          }}
          className="space-y-8"
        >
          <FieldGroup>
            <form.Field name="confirmationInput">
              {field => {
                const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;

                return (
                  <Field data-invalid={isInvalid}>
                    <FieldLabel htmlFor={field.name}>Type &quot;DELETE MY ACCOUNT&quot; to confirm</FieldLabel>
                    <Input
                      id={field.name}
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={e => field.handleChange(e.target.value)}
                      aria-invalid={isInvalid}
                      type="text"
                    />
                    <FieldContent>{isInvalid && <FieldError errors={field.state.meta.errors} />}</FieldContent>
                  </Field>
                );
              }}
            </form.Field>
            <form.Field name="confirmDelete">
              {field => {
                const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;

                return (
                  <Field data-invalid={isInvalid}>
                    <div className="border-destructive/30 bg-destructive/5 flex items-start gap-3 border p-4">
                      <Checkbox
                        className="border-destructive data-[state=checked]:bg-destructive data-[state=checked]:border-destructive mt-0.5"
                        checked={!!field.state.value}
                        onCheckedChange={e => field.handleChange(e === true)}
                        id={field.name}
                        name={field.name}
                        onBlur={field.handleBlur}
                        aria-invalid={isInvalid}
                      />
                      <div className="space-y-1">
                        <Label
                          htmlFor="confirm-delete"
                          className="cursor-pointer text-sm leading-none font-medium"
                        >
                          I understand this action is permanent and cannot be undone
                        </Label>
                        <p className="text-muted-foreground text-xs">
                          By checking this box, you acknowledge that all your data will be permanently deleted
                        </p>
                      </div>
                    </div>
                    <FieldContent>{isInvalid && <FieldError errors={field.state.meta.errors} />}</FieldContent>
                  </Field>
                );
              }}
            </form.Field>
          </FieldGroup>
          <Button type="submit" variant="destructive" className="w-full">
            Delete Account
          </Button>
        </form>
      </section>

      <Separator />

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Are you absolutely sure?</DialogTitle>
            <DialogDescription>
              This action cannot be undone. This will permanently delete your account and remove your data from our
              servers.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant={"outline"}>Cancel</Button>
            </DialogClose>
            <Button
              variant={"destructive"}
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
    </>
  );
}
