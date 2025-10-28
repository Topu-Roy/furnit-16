"use client";

import { useEffect, useState } from "react";
import type { ImageType } from "@/generated/prisma/enums";
import { imagesAtom } from "@/state/variant/variant-store";
import { useSetAtom } from "jotai";
import { Check, X } from "lucide-react";
import { toast } from "sonner";
import { useUploadThing } from "@/lib/uploadthing";
import { Badge } from "@/components/ui/badge";

type Props = {
  isAllowedToUpload: boolean;
  imageId: string;
  file: File;
  variantId: string;
  type: ImageType;
  removeImage: (id: string) => void;
};

export function Uploader({ file, variantId, type, imageId, removeImage, isAllowedToUpload }: Props) {
  const setImageAtom = useSetAtom(imagesAtom);
  const [progress, setProgress] = useState(0);

  const { startUpload } = useUploadThing("imageUploader", {
    onUploadProgress: p => setProgress(p),
    onClientUploadComplete: res => {
      const url = res?.[0]?.ufsUrl ?? null;

      setImageAtom(prev => {
        const item = prev.find(item => item.variantId === variantId);

        if (item) {
          return prev.map(prev => (prev.variantId === item.variantId ? { ...item, imageUrl: url, type } : prev));
        }

        return [...prev, { variantId, type, imageUrl: url }];
      });
      setProgress(100);
    },
    onUploadError: e => {
      toast.error(e.message ?? `Failed to upload image: ${e.name}`);
      setProgress(0);
    },
  });

  useEffect(() => {
    if (isAllowedToUpload) {
      (() => {
        void startUpload([file]);
      })();
    }
  }, [file, startUpload, isAllowedToUpload]);

  return (
    <div className="group relative h-full w-full">
      {/* Upload progress / success UI (only when allowed to upload) */}
      {isAllowedToUpload ? (
        <div className="pointer-events-none absolute inset-0 z-10">
          {progress === 0 ? (
            <div className="flex h-full w-full items-center justify-center">
              <Badge>Uploading...</Badge>
            </div>
          ) : null}

          {progress > 0 && progress < 100 ? (
            <div className="flex h-full w-full items-center justify-center">
              <Badge>{progress}%</Badge>
            </div>
          ) : null}

          {/* Bottom-right check when done */}
          {progress === 100 ? (
            <div className="absolute top-2 right-2 flex h-8 w-8 items-center justify-center rounded-full bg-green-600/60 backdrop-blur">
              <Check className="h-4 w-4 text-white" />
            </div>
          ) : null}
        </div>
      ) : null}

      {/* Remove button (only when NOT allowed to upload) */}
      {!isAllowedToUpload ? (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/0 transition-colors duration-200 group-hover:bg-black/40">
          <button
            type="button"
            onClick={e => {
              e.stopPropagation();
              removeImage(imageId);
            }}
            aria-label="Remove image"
            className="scale-90 rounded-full bg-white/90 p-2 text-slate-900 opacity-0 transition-all duration-200 group-hover:scale-100 group-hover:opacity-100 hover:bg-white hover:text-red-600 focus:ring-2 focus:ring-red-500 focus:outline-none"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ) : null}
    </div>
  );
}
