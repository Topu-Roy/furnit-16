"use client";

import { useEffect } from "react";
import { useForm } from "@tanstack/react-form";
import { Color } from "@/generated/prisma/enums";
import { variantsAtom } from "@/state/variant/variant-store";
import { useAtom } from "jotai";
import { enum as enum_, number, string, z } from "zod";
import { Button } from "@/components/ui/button";
import { Field, FieldContent, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { InputGroup, InputGroupInput } from "@/components/ui/input-group";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import ImageUploadComponent from "./drop-zone";

const COLORS = ["RED", "BROWN", "WHITE", "BLACK", "GREEN"] as const;

// Zod schema for validation
const createVariantSchema = z.object({
  variantId: string().min(1, "Product ID is required"),
  productId: string().min(1, "Product ID is required"),
  quantity: number().int("Must be a integer.").positive("Can't be a negative number").min(0, "Must be at least 0"),
  color: enum_(Color, "Choose a valid color."),
});

function CreateVariant({ variantId }: { variantId: string }) {
  const [variants, setVariants] = useAtom(variantsAtom);

  useEffect(() => {
    console.log(variants);
  }, [variants]);

  const form = useForm({
    defaultValues: {
      variantId: variantId,
      productId: crypto.randomUUID(),
      quantity: 0,
      color: "",
    },
    validators: {
      onSubmit: createVariantSchema,
    },
    onSubmit: async ({ value }) => {
      setVariants([
        {
          ...value,
          color: value.color as Color,
        },
      ]);
      form.reset();
    },
  });

  function removeVariant(id: string) {
    setVariants(variants.filter(item => item.variantId !== id));
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 p-6">
      <form
        onSubmit={e => {
          e.preventDefault();
          void form.handleSubmit();
        }}
        className="bg-card border-border space-y-8 rounded-lg border p-4 shadow-md"
      >
        <FieldGroup>
          <form.Field name="quantity">
            {field => {
              const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;
              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel htmlFor={field.name}>Quantity</FieldLabel>
                  <InputGroup>
                    <InputGroupInput
                      id={field.name}
                      name={field.name}
                      type="number"
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={e => {
                        const value = parseInt(e.target.value);
                        field.handleChange(isNaN(value) ? 0 : value);
                      }}
                      aria-invalid={isInvalid}
                      placeholder="0"
                    />
                  </InputGroup>
                  <FieldContent>{isInvalid && <FieldError errors={field.state.meta.errors} />}</FieldContent>
                </Field>
              );
            }}
          </form.Field>

          <form.Field name="color">
            {field => {
              const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;
              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel htmlFor={field.name}>Color</FieldLabel>
                  <Select onValueChange={e => field.handleChange(e)} value={field.state.value}>
                    <SelectTrigger
                      id={field.name}
                      name={field.name}
                      onBlur={field.handleBlur}
                      aria-invalid={isInvalid}
                      className="w-min"
                    >
                      <SelectValue placeholder="Select color" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectLabel>Color</SelectLabel>
                        {COLORS.map(color => (
                          <SelectItem key={color} value={color}>
                            {color.charAt(0).toUpperCase() + color.slice(1).toLowerCase()}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                  <FieldContent>{isInvalid && <FieldError errors={field.state.meta.errors} />}</FieldContent>
                </Field>
              );
            }}
          </form.Field>

          <ImageUploadComponent variantId={variantId} />
        </FieldGroup>

        <div className="flex w-full items-center justify-between gap-4">
          <Button
            onClick={() => removeVariant(variantId)}
            variant={"destructive"}
            type="button"
            className="flex-1"
          >
            Remove
          </Button>
          <Button type="submit" className="flex-1">
            Create Variant
          </Button>
        </div>
      </form>
    </div>
  );
}

export function Variant() {
  const [variants, setVariants] = useAtom(variantsAtom);

  function addNewVariant() {
    setVariants(prev => [
      ...prev,
      {
        productId: crypto.randomUUID(),
        variantId: crypto.randomUUID(),
        quantity: 0,
        color: "BLACK",
        images: [{ imageUrl: "", type: "DEFAULT" }],
      },
    ]);
  }

  return (
    <>
      <p>Variants</p>
      <Button onClick={addNewVariant}>Add variant</Button>

      {variants.map(item => (
        <CreateVariant key={item.variantId} variantId={item.variantId} />
      ))}
    </>
  );
}
