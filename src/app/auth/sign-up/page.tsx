"use client";

import { useState } from "react";
import { useForm } from "@tanstack/react-form";
import { useSignInWithOauthMutation, useSignUpWithEmailMutation } from "@/auth/hooks/mutations";
import type { SupportedOAuthProvider } from "@/auth/o-auth-providers";
import { Eye, EyeClosed, Lock, Mail, PenLine, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldContent, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group";
import { Spinner } from "@/components/ui/spinner";
import { SignUpFormSchema } from "../_authSchema/auth-schema";

export default function SignUp() {
  const router = useRouter();
  const [passwordHidden, setPasswordHidden] = useState(true);
  const [confirmPasswordHidden, setConfirmPasswordHidden] = useState(true);
  const signUpWithEmailMutation = useSignUpWithEmailMutation();
  const signInWithOauthMutation = useSignInWithOauthMutation();

  const form = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    validators: {
      onSubmit: SignUpFormSchema,
      onChange: SignUpFormSchema,
    },
    onSubmit: async ({ value }) => {
      form.reset();

      signUpWithEmailMutation.mutate(
        {
          name: value.name,
          email: value.email,
          password: value.password,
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
    },
  });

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
          <form
            id="sign_up_with_email_form"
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
                          id={field.name}
                          name={field.name}
                          value={field.state.value}
                          onBlur={field.handleBlur}
                          onChange={e => field.handleChange(e.target.value)}
                          aria-invalid={isInvalid}
                          type="email"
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
                      <FieldLabel htmlFor={field.name}>Password</FieldLabel>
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
                          id={field.name}
                          name={field.name}
                          value={field.state.value}
                          onBlur={field.handleBlur}
                          onChange={e => field.handleChange(e.target.value)}
                          aria-invalid={isInvalid}
                          type={confirmPasswordHidden ? "password" : "text"}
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
            </FieldGroup>

            <div className="w-full space-y-3">
              <Button className="w-full" type="submit">
                {signUpWithEmailMutation.isPending ? <Spinner /> : "Sign Up"}
              </Button>
              <Button onClick={() => signInWithOauth("github")} className="w-full" type="button" variant="outline">
                Continue with Github
              </Button>
            </div>
          </form>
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
