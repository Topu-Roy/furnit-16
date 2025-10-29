"use client";

import { useEffect } from "react";
import { useForm } from "@tanstack/react-form";
import { Color } from "@/generated/prisma/enums";
import { imagesAtom, variantsAtom } from "@/state/variant/variant-store";
import { useAtom, useSetAtom } from "jotai";
import { enum as enum_, number, string, z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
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
import { Separator } from "@/components/ui/separator";
import ImageUploadComponent from "./drop-zone";

const COLORS = ["RED", "BROWN", "WHITE", "BLACK", "GREEN"] as const;

const createVariantSchema = z.object({
  name: string().nonempty(),
  variantId: string().nonempty(),
  quantity: number().int("Must be a integer.").positive("Can't be a negative number").min(0, "Must be at least 0"),
  color: enum_(Color, "Choose a valid color."),
});

export function VariantItem({ variantId, variantIndex }: { variantId: string; variantIndex: number }) {
  const [variants, setVariants] = useAtom(variantsAtom);
  const setImages = useSetAtom(imagesAtom);

  useEffect(() => {
    console.log(variants);
  }, [variants]);

  const form = useForm({
    defaultValues: {
      variantId: variantId,
      name: "",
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
    setImages(prev => prev.filter(img => img.variantId !== variantId));
  }

  return (
    <Card className="mx-auto max-w-4xl p-4">
      <div className="flex w-full items-center justify-between">
        <CardTitle className="text-xl">Variant {variantIndex}</CardTitle>

        <Button
          onClick={() => removeVariant(variantId)}
          variant={"outline"}
          type="button"
          className="hover:bg-destructive transition-all duration-200 hover:text-white"
        >
          Remove
        </Button>
      </div>

      <Separator />

      <form onSubmit={e => e.preventDefault()}>
        <FieldGroup>
          <form.Field
            name="name"
            validators={{
              onChange: ({ value }) =>
                value
                  ? setVariants(prev =>
                      prev.map(item => (item.variantId === variantId ? { ...item, name: value } : item))
                    )
                  : undefined,
            }}
          >
            {field => {
              const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;
              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel htmlFor={field.name}>Name</FieldLabel>
                  <InputGroup>
                    <InputGroupInput
                      id={field.name}
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={e => field.handleChange(e.target.value)}
                      aria-invalid={isInvalid}
                      placeholder="variant-alpha"
                    />
                  </InputGroup>
                  <FieldContent>
                    {isInvalid && (
                      <FieldError
                        errors={field.state.meta.errors.map(e => ({
                          message: typeof e === "string" ? e : e?.message,
                        }))}
                      />
                    )}
                  </FieldContent>
                </Field>
              );
            }}
          </form.Field>

          <div className="flex w-full items-start justify-between gap-4">
            <form.Field
              name="quantity"
              validators={{
                onChange: ({ value }) =>
                  value
                    ? setVariants(prev =>
                        prev.map(item => (item.variantId === variantId ? { ...item, quantity: value } : item))
                      )
                    : undefined,
              }}
            >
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
                    <FieldContent>
                      {isInvalid && (
                        <FieldError
                          errors={field.state.meta.errors.map(e => ({
                            message: typeof e === "string" ? e : e?.message,
                          }))}
                        />
                      )}
                    </FieldContent>
                  </Field>
                );
              }}
            </form.Field>

            <form.Field
              name="color"
              validators={{
                onChange: ({ value }) =>
                  value
                    ? setVariants(prev =>
                        prev.map(item =>
                          item.variantId === variantId ? { ...item, color: value as Color } : item
                        )
                      )
                    : undefined,
              }}
            >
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
                    <FieldContent>
                      {isInvalid && (
                        <FieldError
                          errors={field.state.meta.errors.map(e => ({
                            message: typeof e === "string" ? e : e?.message,
                          }))}
                        />
                      )}
                    </FieldContent>
                  </Field>
                );
              }}
            </form.Field>
          </div>

          <ImageUploadComponent variantId={variantId} />
        </FieldGroup>
      </form>
    </Card>
  );
}
