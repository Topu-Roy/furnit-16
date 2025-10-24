import { email, object, string } from "zod/v4";

export const signInFormSchema = object({
  email: email("Email is required"),
  password: string("Password is required")
    .min(8, "Password must be at least 8 characters long")
    .max(50, "Password must be at most 50 characters long"),
});

export const SignUpFormSchema = object({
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
