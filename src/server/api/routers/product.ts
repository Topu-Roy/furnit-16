import { Category, type Color } from "@/generated/prisma/enums";
import {
  createProductInputSchema,
  createProductVariantInputSchema,
  createReviewInputSchema,
  getPaginatedProductsInputSchema,
  // updateImageUrlInputSchema,
  updateProductInputSchema,
} from "@/server/api/schema/product";
import { adminProcedure, createTRPCRouter, protectedProcedure, publicProcedure } from "@/server/api/trpc";
import { boolean, enum as enum_, object, string } from "zod/v4";

// import { tryCatch } from "@/lib/try-catch";

export const productRouter = createTRPCRouter({
  getUnpublishedProducts: adminProcedure.query(async ({ ctx }) => {
    const products = await ctx.db.product.findMany({
      where: {
        isLive: false,
      },
      select: {
        id: true,
        title: true,
        description: true,
        price: true,
        createdAt: true,
        variants: {
          select: {
            id: true,
            color: true,
            quantity: true,
            images: {
              select: {
                id: true,
                imageUrl: true,
                type: true,
              },
            },
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return products;
  }),
  getPaginatedProducts: publicProcedure.input(getPaginatedProductsInputSchema).query(async ({ ctx, input }) => {
    // TODO:
    const products = await ctx.db.product.findMany({
      // where: {
      //   isLive: true,
      // },
      skip: (input.currentPage - 1) * input.perPage,
      take: input.perPage,
      select: {
        id: true,
        title: true,
        description: true,
        category: true,
        price: true,
        discount: true,
        rating: true,
        createdAt: true,
        _count: {
          select: {
            reviews: true,
          },
        },
        variants: {
          select: {
            id: true,
            color: true,
            quantity: true,
            images: {
              select: {
                id: true,
                imageUrl: true,
                type: true,
              },
            },
          },
        },
        reviews: {
          select: {
            rating: true,
          },
        },
      },
    });

    return products;
  }),

  getTotalProductCount: publicProcedure.query(async ({ ctx }) => {
    const count = await ctx.db.product.count();

    return count;
  }),

  getProductById: publicProcedure
    .input(object({ productId: string().nonempty() }))
    .query(async ({ ctx, input }) => {
      const product = await ctx.db.product.findFirstOrThrow({
        where: {
          id: input.productId,
        },
        select: {
          id: true,
          category: true,
          createdAt: true,
          description: true,
          price: true,
          title: true,
          isLive: true,
          discount: true,
          rating: true,
          variants: {
            select: {
              id: true,
              color: true,
              images: {
                select: {
                  id: true,
                  imageUrl: true,
                  type: true,
                },
              },
              quantity: true,
            },
          },
          _count: {
            select: {
              variants: true,
              reviews: true,
            },
          },
          reviews: {
            select: {
              id: true,
              comment: true,
              rating: true,
              createdAt: true,
              User: {
                select: {
                  name: true,
                },
              },
            },
          },
        },
      });

      return product;
    }),

  getProductReviews: publicProcedure
    .input(object({ productId: string().nonempty() }))
    .query(async ({ ctx, input }) => {
      const product = await ctx.db.product.findFirstOrThrow({
        // TODO - Add pagination
        where: {
          id: input.productId,
        },
        select: {
          id: true,
          reviews: {
            select: {
              comment: true,
              id: true,
              rating: true,
              User: {
                select: {
                  id: true,
                  image: true,
                  name: true,
                },
              },
            },
          },
          _count: {
            select: {
              reviews: true,
            },
          },
        },
        take: 10,
      });

      return product;
    }),

  getProductsByCategory: publicProcedure
    .input(object({ category: enum_(Category) }))
    .query(async ({ ctx, input }) => {
      const products = await ctx.db.product.findMany({
        where: {
          category: input.category,
        },
        select: {
          id: true,
          category: true,
          createdAt: true,
          description: true,
          price: true,
          title: true,
          isLive: true,
          discount: true,
          rating: true,
          variants: {
            select: {
              id: true,
              color: true,
              images: {
                select: {
                  id: true,
                  imageUrl: true,
                  type: true,
                },
              },
              quantity: true,
            },
          },
          _count: {
            select: {
              variants: true,
              reviews: true,
            },
          },
        },
        take: 4,
        orderBy: {
          rating: "desc",
        },
      });

      return products;
    }),

  createProduct: adminProcedure.input(createProductInputSchema).mutation(async ({ ctx, input }) => {
    const product = await ctx.db.product.create({
      data: {
        title: input.productTitle,
        description: input.productTitle,
        price: input.price,
        discount: input.discount,
        category: input.category,
      },
      select: {
        id: true,
      },
    });

    return product;
  }),

  updateProductStatus: adminProcedure
    .input(object({ productId: string().nonempty(), isLive: boolean() }))
    .mutation(async ({ ctx, input }) => {
      const product = await ctx.db.product.update({
        where: {
          id: input.productId,
        },
        data: {
          isLive: input.isLive,
        },
      });

      return product;
    }),

  createProductVariants: adminProcedure.input(createProductVariantInputSchema).mutation(async ({ ctx, input }) => {
    const transactionRes = await ctx.db.$transaction(async tx => {
      const createdVariants: {
        variantId: string;
        imagesCreated: number;
        color: Color;
      }[] = [];

      const variantPromises = input.map(item => {
        return tx.variant
          .create({
            data: {
              productId: item.productId,
              quantity: item.quantity,
              color: item.color,
            },
            select: {
              id: true,
              color: true,
            },
          })
          .then(variant => ({ variant, images: item.images }));
      });

      //* Create all the variants all at once before images cause images depends on variants
      const newVariants = await Promise.all(variantPromises);

      const imagePromises = newVariants
        .filter(item => item.images.length > 0) // Exclude variants with no images
        .map(item =>
          tx.image
            .createMany({
              data: item.images.map(img => ({
                variantId: item.variant.id,
                type: img.type,
                images: img.imageUrl,
              })),
            })
            .then(res => {
              createdVariants.push({
                variantId: item.variant.id,
                color: item.variant.color,
                imagesCreated: res.count,
              });
            })
        );

      // Handle variants without images synchronously
      newVariants
        .filter(item => item.images.length === 0)
        .forEach(item => {
          createdVariants.push({
            variantId: item.variant.id,
            color: item.variant.color,
            imagesCreated: 0,
          });
        });

      //* Create all the images, all at once
      await Promise.all(imagePromises);

      return createdVariants;
    });

    return transactionRes;
  }),

  // updateImageUrl: adminProcedure.input(updateImageUrlInputSchema).mutation(async ({ ctx, input }) => {
  //   const product = await ctx.db.product.update({
  //     where: {
  //       id: input.productId,
  //     },
  //     data: {
  //       image: input.imageUrl,
  //     },
  //     select: {
  //       id: true,
  //     },
  //   });

  //   return product;
  // }),

  updateProductDetails: adminProcedure.input(updateProductInputSchema).mutation(async ({ ctx, input }) => {
    const product = await ctx.db.product.update({
      where: {
        id: input.productId,
      },
      data: {
        ...input.data,
      },
      select: {
        id: true,
      },
    });

    return product;
  }),

  deleteProduct: adminProcedure
    .input(object({ productId: string().nonempty() }))
    .mutation(async ({ ctx, input }) => {
      const product = await ctx.db.product.delete({
        where: {
          id: input.productId,
        },
        select: {
          id: true,
        },
      });

      return product;
    }),

  createReview: protectedProcedure.input(createReviewInputSchema).mutation(async ({ ctx, input }) => {
    const review = await ctx.db.productReview.create({
      data: {
        userId: ctx.user.id,
        productId: input.productId,
        rating: input.rate,
        comment: input.description,
      },
      select: {
        id: true,
      },
    });

    return review;
  }),
});
