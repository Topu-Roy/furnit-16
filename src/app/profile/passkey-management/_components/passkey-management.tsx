"use client";

import { useState } from "react";
import { useForm } from "@tanstack/react-form";
import { useAddPasskeyMutation, useDeletePasskeyMutation } from "@/auth/hooks/mutations";
import { type Passkey } from "better-auth/plugins/passkey";
import { Key, PenLine, Plus, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { object, string } from "zod/v4";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldContent, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";

const passkeySchema = object({
  name: string().nonempty("Name is required"),
});

export function PasskeyManagement({ passkeys }: { passkeys: Passkey[] }) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const router = useRouter();
  const { mutateAsync: addPasskey, isPending: isAddPasskeyPending } = useAddPasskeyMutation();
  const { mutateAsync: deletePasskey, isPending: isDeletePasskeyPending } = useDeletePasskeyMutation();

  const form = useForm({
    defaultValues: {
      name: "",
    },
    validators: {
      onChange: passkeySchema,
      onSubmit: passkeySchema,
    },
    onSubmit: ({ value }) => {
      void addPasskey(
        {
          data: {
            name: value.name,
          },
        },
        {
          onError: error => {
            toast.error(error.message ?? "Failed to add passkey");
            setIsDialogOpen(false);
          },
          onSuccess: () => {
            toast.success("Passkey added successfully");
            router.refresh();
            setIsDialogOpen(false);
            form.reset();
          },
        }
      );
    },
  });

  async function handleDeletePasskey(passkeyId: string) {
    await deletePasskey(
      { passkeyId },
      {
        onError: error => {
          toast.error(error.message ?? "Failed to delete passkey");
        },
        onSuccess: () => {
          toast.success("Passkey deleted successfully");
          router.refresh();
        },
      }
    );
  }

  return (
    <div className="bg-background min-h-screen">
      {/* Page Header */}
      <div className="border-border border-b">
        <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-foreground text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
                Passkeys
              </h1>
              <p className="text-muted-foreground mt-1 text-sm text-pretty">
                Manage your passkeys for secure, passwordless authentication.
              </p>
            </div>
            <Dialog
              open={isDialogOpen}
              onOpenChange={o => {
                if (o) form.reset();
                setIsDialogOpen(o);
              }}
            >
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4" />
                  Add Passkey
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add New Passkey</DialogTitle>
                  <DialogDescription>
                    Create a new passkey for secure, passwordless authentication.
                  </DialogDescription>
                </DialogHeader>

                <form
                  onSubmit={e => {
                    e.preventDefault();
                    void form.handleSubmit();
                  }}
                  className="space-y-4"
                >
                  <FieldGroup>
                    <form.Field name="name">
                      {field => {
                        const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;

                        return (
                          <Field data-invalid={isInvalid}>
                            <FieldLabel htmlFor={field.name}>Name</FieldLabel>
                            <InputGroup>
                              <InputGroupInput
                                id={field.name}
                                name={field.name}
                                value={field.state.value}
                                onBlur={field.handleBlur}
                                onChange={e => field.handleChange(e.target.value)}
                                aria-invalid={isInvalid}
                                type="text"
                                placeholder="Desktop"
                              />
                              <InputGroupAddon>
                                <PenLine />
                              </InputGroupAddon>
                            </InputGroup>

                            <FieldContent>
                              {isInvalid && <FieldError errors={field.state.meta.errors} />}
                            </FieldContent>
                          </Field>
                        );
                      }}
                    </form.Field>
                  </FieldGroup>

                  <Button
                    type="submit"
                    disabled={isAddPasskeyPending}
                    className="w-full"
                    onClick={e => {
                      e.stopPropagation();
                    }}
                  >
                    {isAddPasskeyPending ? <Spinner /> : "Add Passkey"}
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-4xl p-6">
        {passkeys.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-lg border border-dashed py-16 text-center">
            <div className="bg-muted flex h-16 w-16 items-center justify-center rounded-full">
              <Key className="text-muted-foreground h-8 w-8" />
            </div>
            <h3 className="text-foreground mt-4 text-lg font-semibold">No passkeys yet</h3>
            <p className="text-muted-foreground mt-2 max-w-sm text-sm">
              Add your first passkey for secure, passwordless authentication.
            </p>
            <Button className="mt-6" onClick={() => setIsDialogOpen(true)}>
              <Plus className="h-4 w-4" />
              Add Your First Passkey
            </Button>
          </div>
        ) : (
          <div className="space-y-3">
            {passkeys.map(pk => (
              <div
                key={pk.id}
                className="group bg-card hover:bg-accent/50 flex items-center justify-between rounded-lg border p-4 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="bg-primary/10 flex h-10 w-10 items-center justify-center rounded-lg">
                    <Key className="text-primary h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-foreground font-medium">{pk.name}</h3>
                    <p className="text-muted-foreground text-sm">
                      Created {new Date(pk.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="opacity-0 transition-opacity group-hover:opacity-100"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Delete Passkey</DialogTitle>
                      <DialogDescription>
                        Are you sure you want to delete this passkey? This action cannot be undone.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="flex justify-end gap-2">
                      <DialogClose asChild>
                        <Button variant="outline">Cancel</Button>
                      </DialogClose>
                      <Button
                        variant="destructive"
                        onClick={() => handleDeletePasskey(pk.id)}
                        disabled={isDeletePasskeyPending}
                      >
                        {isDeletePasskeyPending ? <Spinner /> : "Delete"}
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function PasskeysSkeleton() {
  return (
    <div className="bg-background min-h-screen">
      {/* Page Header */}
      <div className="border-border border-b">
        <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <Skeleton className="h-8 w-24" />
              <Skeleton className="mt-1 h-4 w-64" />
            </div>
            <Skeleton className="h-10 w-28" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-4xl p-6">
        {/* List skeleton */}
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="flex items-center justify-between border p-4">
              <div className="flex items-center gap-4">
                <Skeleton className="h-10 w-10" />
                <div>
                  <Skeleton className="h-5 w-32" />
                  <Skeleton className="mt-1 h-4 w-40" />
                </div>
              </div>
              <Skeleton className="h-8 w-8" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
