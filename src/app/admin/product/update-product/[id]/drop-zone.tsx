"use client";

import { useState } from "react";
import { Uploader } from "@/app/admin/product/update-product/[id]/uploader";
import { Star, Upload } from "lucide-react";
import Image from "next/image";
import { useDropzone } from "react-dropzone";
import { Button } from "@/components/ui/button";

type UploadedImage = {
  id: string;
  file: File;
  preview: string;
};

export default function ImageUploadComponent({ variantId }: { variantId: string }) {
  const [primaryImage, setPrimaryImage] = useState<UploadedImage | null>(null);
  const [secondaryImages, setSecondaryImages] = useState<UploadedImage[]>([]);
  const [uploadPrimary, setUploadPrimary] = useState(false);
  const [uploadSecondary, setUploadSecondary] = useState(false);

  const {
    getRootProps: getPrimaryRootProps,
    getInputProps: getPrimaryInputProps,
    isDragActive: isPrimaryDragActive,
    fileRejections: primaryFileRejections,
  } = useDropzone({
    onDrop: acceptedFiles => {
      const imageFile = acceptedFiles.find(file => file.type.startsWith("image/"));
      if (imageFile) {
        processPrimaryImage(imageFile);
      }
    },
    accept: {
      "image/*": [".jpeg", ".jpg", ".png", ".webp"],
    },
    multiple: false,
    maxSize: 4 * 1024 * 1024, // 4MB
  });

  const {
    getRootProps: getSecondaryRootProps,
    getInputProps: getSecondaryInputProps,
    isDragActive: isSecondaryDragActive,
    fileRejections: secondaryFileRejections,
  } = useDropzone({
    onDrop: acceptedFiles => {
      const imageFiles = acceptedFiles.filter(file => file.type.startsWith("image/"));
      processSecondaryImages(imageFiles);
    },
    accept: {
      "image/*": [".jpeg", ".jpg", ".png", ".webp"],
    },
    multiple: true,
    maxSize: 4 * 1024 * 1024, // 4MB
  });

  const processPrimaryImage = (file: File) => {
    const reader = new FileReader();
    reader.onload = e => {
      const preview = e.target?.result as string;
      const newImage: UploadedImage = {
        id: crypto.randomUUID(),
        file,
        preview,
      };
      setPrimaryImage(newImage);
    };
    reader.readAsDataURL(file);
  };

  const processSecondaryImages = (files: File[]) => {
    files.forEach(file => {
      const reader = new FileReader();
      reader.onload = e => {
        const preview = e.target?.result as string;
        const newImage: UploadedImage = {
          id: `secondary-${Date.now()}-${Math.random()}`,
          file,
          preview,
        };
        setSecondaryImages(prev => [...prev, newImage]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removeSecondaryImage = (id: string) => {
    setSecondaryImages(prev => prev.filter(img => img.id !== id));
  };

  const removePrimaryImage = () => {
    setPrimaryImage(null);
  };

  const clearSecondaryImages = () => {
    setSecondaryImages([]);
  };

  return (
    <>
      {/* PRIMARY IMAGE SECTION */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Star className="h-5 w-5 fill-amber-500 text-amber-500" />
          <h2 className="text-lg font-semibold text-slate-900">Primary Image</h2>
          <span className="rounded bg-slate-100 px-2 py-1 text-xs font-medium text-slate-500">Required</span>
        </div>
        <p className="text-sm text-slate-600">
          Upload a single main image that will be displayed as the primary visual
        </p>

        {/* Primary Dropzone */}
        <div
          {...getPrimaryRootProps()}
          className={`relative cursor-pointer overflow-hidden rounded-2xl border-2 border-dashed transition-all duration-200 ${
            isPrimaryDragActive
              ? "scale-105 border-amber-500 bg-amber-50"
              : "border-slate-300 bg-white hover:border-slate-400 hover:bg-slate-50"
          }`}
        >
          <input {...getPrimaryInputProps()} />
          {primaryImage ? (
            <div className="relative aspect-video overflow-hidden bg-slate-100">
              <Image
                fill
                src={primaryImage.preview}
                alt="Primary image preview"
                className="h-full w-full object-cover"
              />

              <Uploader
                isAllowedToUpload={uploadPrimary}
                file={primaryImage.file}
                type="DEFAULT"
                variantId={variantId}
                imageId={primaryImage.id}
                removeImage={removePrimaryImage}
              />

              <div className="absolute right-0 bottom-0 left-0 bg-gradient-to-t from-black/60 to-transparent p-3">
                <p className="truncate text-sm font-medium text-white">{primaryImage.file.name}</p>
              </div>
            </div>
          ) : (
            <div className="relative flex flex-col items-center justify-center p-12 text-center">
              <div className="mb-4 rounded-full bg-gradient-to-br from-amber-100 to-amber-50 p-4">
                <Upload className="h-8 w-8 text-amber-600" strokeWidth={1.5} />
              </div>
              <h3 className="mb-2 text-xl font-semibold text-slate-900">Drop your main image here</h3>
              <p className="mb-4 text-slate-600">or click to browse from your computer</p>
              <p className="text-sm text-slate-500">Supports JPG, PNG, GIF, WebP and more</p>
            </div>
          )}
        </div>

        {/* Errors */}
        <div className="text-destructive">
          {primaryFileRejections.length > 0
            ? primaryFileRejections.map((rejection, index) => (
                <ul key={`${rejection.file.name}-${index}`} className="list-disc">
                  <ul className="list-disc pl-4">
                    {rejection.file.name}

                    <div className="pl-4">
                      {rejection.errors.map(err => (
                        <li key={err.message}>{err.message}</li>
                      ))}
                    </div>
                  </ul>
                </ul>
              ))
            : null}
        </div>

        {primaryImage?.file && !uploadPrimary ? (
          <Button type="button" onClick={() => setUploadPrimary(true)}>
            Upload
          </Button>
        ) : null}
      </div>

      {/* SECONDARY IMAGES SECTION */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <div className="flex h-5 w-5 items-center justify-center rounded-full border-2 border-blue-500">
            <div className="h-2 w-2 rounded-full bg-blue-500" />
          </div>
          <h2 className="text-lg font-semibold text-slate-900">Secondary Images</h2>
          <span className="rounded bg-slate-100 px-2 py-1 text-xs font-medium text-slate-500">Optional</span>
        </div>
        <p className="text-sm text-slate-600">Add additional images to complement your primary image</p>

        {/* Secondary Dropzone */}
        {secondaryImages.length === 0 ? (
          <div
            {...getSecondaryRootProps()}
            className={`relative cursor-pointer overflow-hidden rounded-2xl border-2 border-dashed transition-all duration-200 ${
              isSecondaryDragActive
                ? "scale-105 border-blue-500 bg-blue-50"
                : "border-slate-300 bg-white hover:border-slate-400 hover:bg-slate-50"
            }`}
          >
            <input {...getSecondaryInputProps()} />
            <div className="relative flex flex-col items-center justify-center p-12 text-center">
              <div className="mb-4 rounded-full bg-gradient-to-br from-blue-100 to-blue-50 p-4">
                <Upload className="h-8 w-8 text-blue-600" strokeWidth={1.5} />
              </div>
              <h3 className="mb-2 text-xl font-semibold text-slate-900">Drop your additional images here</h3>
              <p className="mb-4 text-slate-600">or click to browse from your computer</p>
              <p className="text-sm text-slate-500">Upload multiple images at once</p>
            </div>
          </div>
        ) : null}

        {/* Secondary Images Count and Clear Button */}
        {secondaryImages.length > 0 && (
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700">
                {secondaryImages.length} {secondaryImages.length === 1 ? "image" : "images"} selected
              </div>
            </div>
            <button
              onClick={clearSecondaryImages}
              className="rounded-lg px-4 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
            >
              Clear all
            </button>
          </div>
        )}

        {/* Secondary Thumbnails Grid */}
        {secondaryImages.length > 0 && (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
            {secondaryImages.map(image => (
              <div
                key={image.id}
                className="group relative aspect-square overflow-hidden rounded-xl bg-slate-100 shadow-sm transition-shadow hover:shadow-md"
              >
                <Image
                  fill
                  src={image.preview}
                  alt="Secondary image preview"
                  className="h-full w-full object-cover"
                />

                <Uploader
                  isAllowedToUpload={uploadSecondary}
                  file={image.file}
                  type="SECONDARY"
                  variantId={variantId}
                  imageId={image.id}
                  removeImage={removeSecondaryImage}
                />

                <div className="absolute right-0 bottom-0 left-0 bg-gradient-to-t from-black/60 to-transparent p-2 opacity-0 transition-opacity group-hover:opacity-100">
                  <p className="truncate text-xs font-medium text-white">{image.file.name}</p>
                </div>
              </div>
            ))}
            <div
              {...getSecondaryRootProps()}
              className={`relative cursor-pointer overflow-hidden rounded-2xl border-2 border-dashed transition-all duration-200 ${
                isSecondaryDragActive
                  ? "scale-105 border-blue-500 bg-blue-50"
                  : "border-slate-300 bg-white hover:border-slate-400 hover:bg-slate-50"
              }`}
            >
              <input {...getSecondaryInputProps()} />
              <div className="flex h-full items-center justify-center p-12 text-center">
                <div className="rounded-full bg-gradient-to-br from-blue-100 to-blue-50 p-4">
                  <Upload className="h-8 w-8 text-blue-600" strokeWidth={1.5} />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Errors */}
        {secondaryFileRejections.length > 0 ? (
          <div className="text-destructive space-y-4 pt-6">
            <p className="text-lg font-semibold">Errors</p>

            {secondaryFileRejections.map((rejection, index) => (
              <ul
                key={`${rejection.file.name}-${index}`}
                className="bg-destructive/5 w-full list-disc rounded-lg p-2"
              >
                <ul className="list-disc pl-4">
                  <p className="text-sm font-semibold">{rejection.file.name}</p>

                  <div className="pl-4">
                    {rejection.errors.map(err => (
                      <li key={err.message} className="pt-2 text-xs">
                        {err.code === "file-too-large" ? "File is larger than 4MB" : err.message}
                      </li>
                    ))}
                  </div>
                </ul>
              </ul>
            ))}
          </div>
        ) : null}

        {secondaryImages.length > 0 && !uploadSecondary ? (
          <Button onClick={() => setUploadSecondary(true)}>Upload</Button>
        ) : null}

        {/* Empty state message for secondary */}
        {secondaryImages.length === 0 && (
          <div className="py-4 text-center">
            <p className="text-sm text-slate-500">
              No secondary images uploaded yet. Add images to enhance your primary image.
            </p>
          </div>
        )}
      </div>
    </>
  );
}
