"use client";

import { useState } from "react";
import { useDeleteUserMutation } from "@/auth/hooks/mutations";
import { zodResolver } from "@hookform/resolvers/zod";
import { FileText } from "lucide-react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { boolean, object, string, type infer as ZodInfer } from "zod/v4";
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
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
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

type ConfirmValues = ZodInfer<typeof confirmSchema>;

export function ConfirmAccountDeletion() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const { mutate, isPending } = useDeleteUserMutation();

  const form = useForm<ConfirmValues>({
    resolver: zodResolver(confirmSchema),
    defaultValues: {
      confirmationInput: "",
      confirmDelete: false,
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

  function onSubmit(values: ConfirmValues) {
    if (!values.confirmDelete) {
      toast.error("You must confirm the deletion.");
      return;
    }
    setOpen(true);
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

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            {/* Confirmation Input */}
            <div className="space-y-2">
              <Label htmlFor="confirmation-input" className="text-sm font-medium">
                Please type &quot;DELETE MY ACCOUNT&quot; to confirm
              </Label>
              <FormField
                control={form.control}
                name="confirmationInput"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input id="confirmation-input" type={"text"} placeholder={"DELETE MY ACCOUNT"} {...field} />
                    </FormControl>
                    <FormMessage className="text-xs" />
                  </FormItem>
                )}
              />
            </div>

            {/* Checkbox */}
            <FormField
              control={form.control}
              name="confirmDelete"
              render={({ field }) => (
                <FormItem>
                  <div className="border-destructive/30 bg-destructive/5 flex items-start gap-3 border p-4">
                    <FormControl>
                      <Checkbox
                        id="confirm-delete"
                        className="border-destructive data-[state=checked]:bg-destructive data-[state=checked]:border-destructive mt-0.5"
                        checked={!!field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                    <div className="space-y-1">
                      <Label htmlFor="confirm-delete" className="cursor-pointer text-sm leading-none font-medium">
                        I understand this action is permanent and cannot be undone
                      </Label>
                      <p className="text-muted-foreground text-xs">
                        By checking this box, you acknowledge that all your data will be permanently deleted
                      </p>
                    </div>
                  </div>
                  <FormMessage className="text-xs" />
                </FormItem>
              )}
            />

            <Button type="submit" variant="destructive" className="w-full">
              Delete Account
            </Button>
          </form>
        </Form>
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
