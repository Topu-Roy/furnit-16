"use client";

import { Suspense } from "react";
import { useForm } from "@tanstack/react-form";
import type { Category } from "@/generated/prisma/enums";
import { createProductInputSchema } from "@/server/api/schema/product";
import { api } from "@/trpc/react";
import { DollarSign, Percent } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Field, FieldContent, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupTextarea } from "@/components/ui/input-group";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Spinner } from "@/components/ui/spinner";

const category = ["CHAIR", "TABLE", "BED", "SOFA", "WARDROBE", "RACK", "LAMP"] satisfies Category[];

export default function Page() {
  return (
    <Suspense>
      <CreateProduct />
    </Suspense>
  );
}

function CreateProduct() {
  const router = useRouter();
  const { mutate: createProduct, isPending } = api.product.createProduct.useMutation();

  const form = useForm({
    defaultValues: {
      productTitle: "",
      description: "",
      price: 0,
      category: "",
      discount: 0,
    },
    validators: {
      onSubmit: createProductInputSchema,
      onChange: createProductInputSchema,
    },
    onSubmit: async ({ value }) => {
      createProduct(
        {
          ...value,
          category: value.category as Category,
        },
        {
          onError(err) {
            toast.error(err.message ?? "An error occurred while creating product");
          },
          onSuccess(data) {
            form.reset();
            router.push(`/admin/product/update-product/${data.id}`);
          },
        }
      );
    },
  });

  return (
    <div className="container mx-auto">
      <form
        id="sign_in_with_email_form"
        onSubmit={e => {
          e.preventDefault();
          void form.handleSubmit();
        }}
        className="bg-card border-border mx-auto mt-8 max-w-4xl space-y-8 rounded-lg border p-4 shadow-md"
      >
        <FieldGroup>
          <form.Field name="productTitle">
            {field => {
              const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;

              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel htmlFor={field.name}>Title</FieldLabel>
                  <InputGroup>
                    <InputGroupInput
                      id={field.name}
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={e => field.handleChange(e.target.value)}
                      aria-invalid={isInvalid}
                      placeholder="product title"
                    />
                  </InputGroup>
                  <FieldContent>{isInvalid && <FieldError errors={field.state.meta.errors} />}</FieldContent>
                </Field>
              );
            }}
          </form.Field>
          <form.Field name="description">
            {field => {
              const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;

              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel htmlFor={field.name}>Description</FieldLabel>
                  <InputGroup>
                    <InputGroupTextarea
                      id={field.name}
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={e => field.handleChange(e.target.value)}
                      aria-invalid={isInvalid}
                      placeholder="product description"
                    />
                  </InputGroup>
                  <FieldContent>{isInvalid && <FieldError errors={field.state.meta.errors} />}</FieldContent>
                </Field>
              );
            }}
          </form.Field>
          <div className="flex w-full justify-between gap-4">
            <form.Field name="price">
              {field => {
                const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;

                return (
                  <Field data-invalid={isInvalid}>
                    <FieldLabel htmlFor={field.name}>Price</FieldLabel>
                    <InputGroup>
                      <InputGroupInput
                        id={field.name}
                        name={field.name}
                        type="number"
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={e => {
                          const value = parseFloat(e.target.value);
                          field.handleChange(isNaN(value) ? 0 : value);
                        }}
                        aria-invalid={isInvalid}
                        placeholder="49"
                      />
                      <InputGroupAddon>
                        <DollarSign />
                      </InputGroupAddon>
                    </InputGroup>
                    <FieldContent>{isInvalid && <FieldError errors={field.state.meta.errors} />}</FieldContent>
                  </Field>
                );
              }}
            </form.Field>
            <form.Field name="discount">
              {field => {
                const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;

                return (
                  <Field data-invalid={isInvalid}>
                    <FieldLabel htmlFor={field.name}>
                      Discount <span className="text-muted-foreground text-sm">(in percentage)</span>
                    </FieldLabel>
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
                        placeholder="product description"
                      />
                      <InputGroupAddon>
                        <Percent />
                      </InputGroupAddon>
                    </InputGroup>
                    <FieldContent>{isInvalid && <FieldError errors={field.state.meta.errors} />}</FieldContent>
                  </Field>
                );
              }}
            </form.Field>
          </div>
          <form.Field name="category">
            {field => {
              const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;

              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel htmlFor={field.name}>Category</FieldLabel>
                  <Select onValueChange={e => field.handleChange(e)} value={field.state.value}>
                    <SelectTrigger
                      id={field.name}
                      defaultValue={"user"}
                      name={field.name}
                      onBlur={field.handleBlur}
                      aria-invalid={isInvalid}
                      className="w-min"
                    >
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectLabel>Category</SelectLabel>
                        {category.map(item => (
                          <SelectItem key={item} value={item}>
                            {item.charAt(0).toUpperCase() + item.slice(1).toLowerCase()}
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
        </FieldGroup>

        <div className="w-full space-y-3">
          <Button type="submit" className="w-full" disabled={isPending}>
            {isPending ? <Spinner /> : "Create"}
          </Button>
        </div>
      </form>
    </div>
  );
}
