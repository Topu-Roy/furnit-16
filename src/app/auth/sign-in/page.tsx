"use client";

import { useState } from "react";
import { useForm } from "@tanstack/react-form";
import { useSignInWithEmailMutation, useSignInWithOauthMutation } from "@/auth/hooks/mutations";
import { Eye, EyeClosed, Lock, Mail } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldContent, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group";
import { Spinner } from "@/components/ui/spinner";
import { signInFormSchema } from "../_authSchema/auth-schema";

export default function SignIn() {
  const router = useRouter();
  const [passwordHidden, setPasswordHidden] = useState(true);
  const signInWithEmailMutation = useSignInWithEmailMutation();
  const signInWithOauthMutation = useSignInWithOauthMutation();

  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    validators: {
      onSubmit: signInFormSchema,
      onChange: signInFormSchema,
    },
    onSubmit: async ({ value }) => {
      form.reset();

      signInWithEmailMutation.mutate(
        {
          email: value.email,
          password: value.password,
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
    },
  });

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
          <form
            id="sign_in_with_email_form"
            onSubmit={e => {
              e.preventDefault();
              void form.handleSubmit();
            }}
            className="space-y-8"
          >
            <FieldGroup>
              <form.Field name="email">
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
                          placeholder="shadcn@example.com"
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
            </FieldGroup>

            <div className="w-full space-y-3">
              <Button type="button" className="w-full" disabled={signInWithEmailMutation.isPending}>
                {signInWithEmailMutation.isPending ? <Spinner /> : "Sign in"}
              </Button>
              <Button
                form="sign_in_with_email_form"
                type="submit"
                onClick={signInWithGithub}
                disabled={signInWithOauthMutation.isPending}
                className="w-full"
                variant="outline"
              >
                {signInWithOauthMutation.isPending ? <Spinner /> : "Continue with Github"}
              </Button>
            </div>
          </form>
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
