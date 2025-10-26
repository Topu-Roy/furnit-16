"use client";

import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { authClient } from "@/auth/auth-client";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeClosed, Lock, Mail, PenLine, Plus, ShieldCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { email, enum as enum_, object, string, type infer as ZodInfer } from "zod/v4";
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
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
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

type CreateUserProps = { email: string; name: string; password: string; role: "user" | "admin" };

const formSchema = object({
  name: string("Name is required")
    .min(2, "Name must be at least 2 characters long")
    .max(50, "Name must be at most 50 characters long"),
  email: email("Email is required"),
  password: string("Password is required")
    .min(8, "Password must be at least 8 characters long")
    .max(50, "Password must be at most 50 characters long"),
  role: enum_(["user", "admin"]),
  confirmPassword: string("Confirm password is required")
    .min(8, "Confirm password must be at least 8 characters long")
    .max(50, "Confirm password must be at most 50 characters long"),
}).refine(data => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

type FormType = ZodInfer<typeof formSchema>;

export function CreateUser() {
  const [passwordHidden, setPasswordHidden] = useState(true);
  const [confirmPasswordHidden, setConfirmPasswordHidden] = useState(true);
  const [open, setOpen] = useState(false);
  const router = useRouter();

  const { mutate, isPending } = useMutation({
    mutationFn: async function createUser({ email, name, password, role }: CreateUserProps) {
      await authClient.admin.createUser(
        {
          email,
          name,
          password,
          role,
        },
        {
          onSuccess() {
            toast.success("Successfully created new user.");
            router.refresh();
            setOpen(false);
          },
          onError(context) {
            toast.error(context.error.message ?? "Failed to create new user.");
          },
        }
      );
    },
  });

  const form = useForm<FormType>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      role: "user",
      password: "",
      confirmPassword: "",
    },
  });

  function onSubmit(values: FormType) {
    mutate({
      email: values.email,
      name: values.name,
      password: values.password,
      role: values.role,
    });
  }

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

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <InputGroup>
                      <InputGroupInput type="text" placeholder="jhon doe" {...field} />
                      <InputGroupAddon>
                        <PenLine />
                      </InputGroupAddon>
                    </InputGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <InputGroup>
                      <InputGroupInput type="email" placeholder="shadcn@example.com" {...field} />
                      <InputGroupAddon>
                        <Mail />
                      </InputGroupAddon>
                    </InputGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <InputGroup>
                      <InputGroupInput type={passwordHidden ? "password" : "text"} {...field} />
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
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="confirmPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Confirm Password</FormLabel>
                  <FormControl>
                    <InputGroup>
                      <InputGroupInput type={confirmPasswordHidden ? "password" : "text"} {...field} />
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
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="role"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Role</FormLabel>
                  <FormControl>
                    <Select>
                      <SelectTrigger className="w-min">
                        <SelectValue defaultValue={"user"} {...field} placeholder="Select role" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectLabel>Role</SelectLabel>
                          <SelectItem value="user">User</SelectItem>
                          <SelectItem value="admin">Admin</SelectItem>
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter>
              <DialogClose asChild>
                <Button variant={"outline"} disabled={isPending}>
                  Cancel
                </Button>
              </DialogClose>
              <Button
                type="submit"
                variant={"destructive"}
                onClick={e => e.stopPropagation()}
                disabled={isPending}
              >
                {isPending ? <Spinner /> : "Confirm"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
