"use client";

import { useState } from "react";
import { useSignInWithEmailMutation, useSignInWithOauthMutation } from "@/auth/hooks/mutations";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeClosed, Lock, Mail } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { email, object, string, type infer as ZodInfer } from "zod/v4";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group";
import { Spinner } from "@/components/ui/spinner";

const formSchema = object({
  email: email("Email is required"),
  password: string("Password is required")
    .min(8, "Password must be at least 8 characters long")
    .max(50, "Password must be at most 50 characters long"),
});

type FormType = ZodInfer<typeof formSchema>;

export default function SignIn() {
  const router = useRouter();
  const [passwordHidden, setPasswordHidden] = useState(true);
  const signInWithEmailMutation = useSignInWithEmailMutation();
  const signInWithOauthMutation = useSignInWithOauthMutation();

  const form = useForm<FormType>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  function onSubmit(values: FormType) {
    signInWithEmailMutation.mutate(
      {
        email: values.email,
        password: values.password,
      },
      {
        onError(err) {
          toast.error(err.message ?? "An error occurred while signing in");
        },
        onSuccess() {
          router.push("/");
        },
      }
    );
  }

  function signInWithGithub() {
    signInWithOauthMutation.mutate(
      {
        provider: "github",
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

  return (
    <div className="container mx-auto flex min-h-screen items-center justify-center">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle>Sign in to your account</CardTitle>
          <CardDescription>Enter your details below to sign in</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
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
              <div className="w-full space-y-3">
                <Button className="w-full" type="submit" disabled={signInWithEmailMutation.isPending}>
                  {signInWithEmailMutation.isPending ? <Spinner /> : "Sign in"}
                </Button>
                <Button
                  onClick={signInWithGithub}
                  disabled={signInWithOauthMutation.isPending}
                  className="w-full"
                  type="button"
                  variant="outline"
                >
                  {signInWithOauthMutation.isPending ? <Spinner /> : "Continue with Github"}
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
        <CardFooter>
          <p className="w-full text-center text-sm text-gray-600">
            Don&apos;t have an account?{" "}
            <Link href="/auth/sign-up" className="text-foreground pl-2 font-medium hover:underline">
              Sign up
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
