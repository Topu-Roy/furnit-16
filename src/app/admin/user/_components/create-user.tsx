"use client";

import { useState } from "react";
import { useForm } from "@tanstack/react-form";
import { useCreateUserMutation } from "@/auth/hooks/admin-mutations";
import { Eye, EyeClosed, Lock, Mail, PenLine, Plus, ShieldCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { email, enum as enum_, object, string } from "zod/v4";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldContent, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Spinner } from "@/components/ui/spinner";

const formSchema = object({
  name: string("Name is required")
    .min(2, "Name must be at least 2 characters long")
    .max(50, "Name must be at most 50 characters long"),
  email: email("Email is required"),
  password: string("Password is required")
    .min(8, "Password must be at least 8 characters long")
    .max(50, "Password must be at most 50 characters long"),
  role: enum_(["user", "admin"], "Role must be user or admin"),
  confirmPassword: string("Confirm password is required")
    .min(8, "Confirm password must be at least 8 characters long")
    .max(50, "Confirm password must be at most 50 characters long"),
}).refine(data => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

export function CreateUser() {
  const [passwordHidden, setPasswordHidden] = useState(true);
  const [confirmPasswordHidden, setConfirmPasswordHidden] = useState(true);
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const { mutate: createUser, isPending } = useCreateUserMutation();

  const form = useForm({
    defaultValues: {
      name: "",
      email: "",
      role: "user",
      password: "",
      confirmPassword: "",
    },
    validators: {
      onSubmit: formSchema,
      onChange: formSchema,
    },
    onSubmit: async ({ value }) => {
      form.reset();

      createUser(
        {
          email: value.email,
          name: value.name,
          password: value.password,
          role: value.role as "admin" | "user",
        },
        {
          onSuccess() {
            toast.success("Successfully created new user.");
            router.refresh();
            setOpen(false);
          },
          onError(context) {
            toast.error(context.message ?? "Failed to create new user.");
          },
        }
      );
    },
  });

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">
          <Plus size={14} className="mr-1" />
          Add user
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create new user</DialogTitle>
          <DialogDescription>Please fill in the following information to create a new user.</DialogDescription>
        </DialogHeader>

        <form
          id="sign_in_with_email_form"
          onSubmit={e => {
            e.preventDefault();
            void form.handleSubmit();
          }}
          className="space-y-8"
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
                        placeholder="jhon doe"
                      />
                      <InputGroupAddon>
                        <PenLine />
                      </InputGroupAddon>
                    </InputGroup>

                    <FieldContent>{isInvalid && <FieldError errors={field.state.meta.errors} />}</FieldContent>
                  </Field>
                );
              }}
            </form.Field>
            <form.Field name="email">
              {field => {
                const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;

                return (
                  <Field data-invalid={isInvalid}>
                    <FieldLabel htmlFor={field.name}>Email</FieldLabel>
                    <InputGroup>
                      <InputGroupInput
                        type="email"
                        placeholder="shadcn@example.com"
                        id={field.name}
                        name={field.name}
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={e => field.handleChange(e.target.value)}
                        aria-invalid={isInvalid}
                      />
                      <InputGroupAddon>
                        <Mail />
                      </InputGroupAddon>
                    </InputGroup>
                    <FieldContent>{isInvalid && <FieldError errors={field.state.meta.errors} />}</FieldContent>
                  </Field>
                );
              }}
            </form.Field>
            <form.Field name="password">
              {field => {
                const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;

                return (
                  <Field data-invalid={isInvalid}>
                    <FieldLabel htmlFor={field.name}>Email</FieldLabel>
                    <InputGroup>
                      <InputGroupInput
                        id={field.name}
                        name={field.name}
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={e => field.handleChange(e.target.value)}
                        aria-invalid={isInvalid}
                        type={passwordHidden ? "password" : "text"}
                      />
                      <InputGroupAddon>
                        <Lock />
                      </InputGroupAddon>
                      <InputGroupAddon align="inline-end">
                        <InputGroupButton
                          className="flex items-center justify-center"
                          onClick={() => setPasswordHidden(!passwordHidden)}
                          type="button"
                          variant={"ghost"}
                          size={"sm"}
                        >
                          {passwordHidden ? <EyeClosed size={"16"} /> : <Eye size={"16"} />}
                        </InputGroupButton>
                      </InputGroupAddon>
                    </InputGroup>
                    <FieldContent>{isInvalid && <FieldError errors={field.state.meta.errors} />}</FieldContent>
                  </Field>
                );
              }}
            </form.Field>
            <form.Field name="confirmPassword">
              {field => {
                const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;

                return (
                  <Field data-invalid={isInvalid}>
                    <FieldLabel htmlFor={field.name}>Confirm password</FieldLabel>
                    <InputGroup>
                      <InputGroupInput
                        type={confirmPasswordHidden ? "password" : "text"}
                        id={field.name}
                        name={field.name}
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={e => field.handleChange(e.target.value)}
                        aria-invalid={isInvalid}
                      />
                      <InputGroupAddon>
                        <ShieldCheck />
                      </InputGroupAddon>
                      <InputGroupAddon align="inline-end">
                        <InputGroupButton
                          className="flex items-center justify-center"
                          onClick={() => setConfirmPasswordHidden(!confirmPasswordHidden)}
                          type="button"
                          variant={"ghost"}
                          size={"sm"}
                        >
                          {confirmPasswordHidden ? <EyeClosed size={"16"} /> : <Eye size={"16"} />}
                        </InputGroupButton>
                      </InputGroupAddon>
                    </InputGroup>
                    <FieldContent>{isInvalid && <FieldError errors={field.state.meta.errors} />}</FieldContent>
                  </Field>
                );
              }}
            </form.Field>
            <form.Field name="role">
              {field => {
                const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;

                return (
                  <Field data-invalid={isInvalid}>
                    <FieldLabel htmlFor={field.name}>Role</FieldLabel>
                    <Select onValueChange={e => field.handleChange(e)} value={field.state.value}>
                      <SelectTrigger
                        id={field.name}
                        defaultValue={"user"}
                        name={field.name}
                        onBlur={field.handleBlur}
                        aria-invalid={isInvalid}
                        className="w-min"
                      >
                        <SelectValue placeholder="Select role" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectLabel>Role</SelectLabel>
                          <SelectItem value="user">User</SelectItem>
                          <SelectItem value="admin">Admin</SelectItem>
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                    <FieldContent>{isInvalid && <FieldError errors={field.state.meta.errors} />}</FieldContent>
                  </Field>
                );
              }}
            </form.Field>
          </FieldGroup>

          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant={"outline"} disabled={isPending}>
                Cancel
              </Button>
            </DialogClose>
            <Button type="submit" variant={"destructive"} onClick={e => e.stopPropagation()} disabled={isPending}>
              {isPending ? <Spinner /> : "Confirm"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
