import { getServerAuthSession } from "@/auth/auth";
import { createUploadthing, type FileRouter } from "uploadthing/next";
import { UploadThingError } from "uploadthing/server";

const f = createUploadthing();

export const UTImageRouter = {
  imageUploader: f({
    image: { maxFileSize: "4MB" },
  })
    .middleware(async () => {
      //* This code runs on the server before upload
      const session = await getServerAuthSession();

      if (session?.user.role !== "admin") {
        throw new UploadThingError({ code: "FORBIDDEN", message: "Not an admin." }) as Error;
      }

      //* Whatever is returned here is accessible in onUploadComplete as `metadata`
      return { userId: session.user.id };
    })
    .onUploadComplete(data => {
      //* Whatever is returned here is sent to the client-side `onClientUploadComplete` callback
      return {
        metadata: data.metadata,
        file: { name: data.file.name, size: data.file.size, ufsUrl: data.file.ufsUrl },
      };
    }),
} satisfies FileRouter;

export type UTImageRouterType = typeof UTImageRouter;
