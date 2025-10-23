"use client";

import { useState } from "react";
import { useSignInWithOauthMutation, useSignUpWithEmailMutation } from "@/auth/hooks/mutations";
import { SupportedOAuthProvider } from "@/auth/o-auth-providers";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeClosed, Lock, Mail, PenLine, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { email, object, string, type infer as ZodInfer } from "zod/v4";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group";

const formSchema = object({
  name: string("Name is required")
    .min(2, "Name must be at least 2 characters long")
    .max(50, "Name must be at most 50 characters long"),
  email: email("Email is required"),
  password: string("Password is required")
    .min(8, "Password must be at least 8 characters long")
    .max(50, "Password must be at most 50 characters long"),
  confirmPassword: string("Confirm password is required")
    .min(8, "Confirm password must be at least 8 characters long")
    .max(50, "Confirm password must be at most 50 characters long"),
}).refine(data => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

type FormType = ZodInfer<typeof formSchema>;

export default function SignUp() {
  const router = useRouter();
  const [passwordHidden, setPasswordHidden] = useState(true);
  const [confirmPasswordHidden, setConfirmPasswordHidden] = useState(true);
  const signUpWithEmailMutation = useSignUpWithEmailMutation();
  const signInWithOauthMutation = useSignInWithOauthMutation();

  const form = useForm<FormType>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  function onSubmit(values: FormType) {
    signUpWithEmailMutation.mutate(
      {
        name: values.name,
        email: values.email,
        password: values.password,
      },
      {
        onError(context) {
          toast.error(context.message ?? "An error occurred");
        },
        onSuccess() {
          router.push("/");
        },
      }
    );
  }

  function signInWithOauth(provider: SupportedOAuthProvider) {
    signInWithOauthMutation.mutate(
      {
        provider,
      },
      {
        onError(context) {
          toast.error(context.message ?? `Error signing in with ${provider}`);
        },
      }
    );
  }

  return (
    <div className="container mx-auto flex min-h-screen items-center justify-center">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle>Create an account</CardTitle>
          <CardDescription>Enter your details below to create your account</CardDescription>
        </CardHeader>
        <CardContent>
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
              <div className="w-full space-y-3">
                <Button className="w-full" type="submit">
                  Sign Up
                </Button>
                <Button
                  onClick={() => signInWithOauth("github")}
                  className="w-full"
                  type="button"
                  variant="outline"
                >
                  Continue with Github
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
        <CardFooter>
          <p className="w-full text-center text-sm text-gray-600">
            Already have an account?{" "}
            <Link href="/auth/sign-in" className="text-foreground pl-2 font-medium hover:underline">
              Sign in
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
