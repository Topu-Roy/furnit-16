import { getServerAuthSession } from "@/auth/auth";
import { createUploadthing, type FileRouter } from "uploadthing/next";

const f = createUploadthing();

export const myFileRouter = {
  imageUploader: f({
    image: {
      maxFileSize: "4MB",
      maxFileCount: 5,
    },
  })
    .middleware(async () => {
      // This code runs on the server before upload
      const session = await getServerAuthSession();

      if (!session?.user.id) throw new Error("Unauthorized");
      if (session.user.role !== "ADMIN") throw new Error("Unauthorized");

      // Whatever is returned here is accessible in onUploadComplete as `metadata`
      return { userId: session.user.id };
    })
    .onUploadComplete(({ metadata, file }) => {
      // Whatever is returned here is sent to the client-side `onClientUploadComplete` callback
      return { metadata, file };
    }),
} satisfies FileRouter;

export type MyFileRouter = typeof myFileRouter;
