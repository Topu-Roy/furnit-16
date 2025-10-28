import { Github, Globe } from "lucide-react";

export type SupportedOAuthProvider = "github" | "google";
export const SUPPORTED_OAUTH_PROVIDERS: SupportedOAuthProvider[] = ["github", "google"];

export const SUPPORTED_OAUTH_PROVIDER_DETAILS: Record<
  SupportedOAuthProvider,
  { name: string; Icon: React.ComponentType<React.SVGProps<SVGSVGElement>> }
> = {
  github: {
    name: "GitHub",
    Icon: Github,
  },
  google: {
    name: "Google",
    Icon: Globe,
  },
};
