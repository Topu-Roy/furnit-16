import { int, object } from "zod/v4";

export const getUsersListInputSchema = object({
  limit: int().nonnegative().default(50),
  offset: int().nonnegative().default(0),
});
