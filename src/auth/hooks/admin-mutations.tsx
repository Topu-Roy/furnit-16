import { useMutation } from "@tanstack/react-query";
import { authClient } from "../auth-client";

type CreateUserProps = { email: string; name: string; password: string; role: "user" | "admin" };

export function useCreateUserMutation() {
  return useMutation({
    mutationFn: async function createUser({ email, name, password, role }: CreateUserProps) {
      await authClient.admin.createUser({
        email,
        name,
        password,
        role,
      });
    },
  });
}
