import { createRouteHandler } from "uploadthing/next";
import { UTImageRouter } from "./core";

// Export routes for Next App Router
export const { GET, POST } = createRouteHandler({
  router: UTImageRouter,

  // Apply an (optional) custom config:
  // config: { ... },
});
