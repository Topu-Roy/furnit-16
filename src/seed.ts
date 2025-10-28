"use server";

import type { Category } from "./generated/prisma/enums";
import { seedData } from "./lib/seed";
import { tryCatch } from "./lib/try-catch";
import { db } from "./server/db";

const categories = ["BED", "CHAIR", "LAMP", "RACK", "SOFA", "TABLE", "WARDROBE"] satisfies Category[];

export async function SeedDB() {
  const { data, error } = await tryCatch(
    db.$transaction(
      async tx => {
        const dbPromises = categories.flatMap(category => {
          return seedData[category].map(product => {
            return tx.product.create({
              data: {
                category: product.category,
                description: product.description,
                price: product.price,
                title: product.title,
                createdAt: product.createdAt,
                reviews: {
                  create: product.reviews.map(review => ({
                    comment: review.comment,
                    rating: review.rating,
                    createdAt: review.createdAt,
                    userId: review.userId,
                  })),
                },
                variants: {
                  create: product.variants.map(variant => ({
                    name: "variant",
                    color: variant.color,
                    quantity: variant.quantity,
                    createdAt: variant.createdAt,
                    images: {
                      create: variant.images.map(image => ({
                        imageUrl: image.imageUrl,
                        type: image.type,
                        createdAt: image.createdAt,
                      })),
                    },
                  })),
                },
              },
            });
          });

          // return tx.product.createMany({
          //   data: seedData[category].map(product => ({
          //     category: product.category,
          //     description: product.description,
          //     price: product.price,
          //     title: product.title,
          //     createdAt: product.createdAt,
          //     reviews: {
          //       create: product.reviews.map(review => ({
          //         comment: review.comment,
          //         rating: review.rating,
          //         createdAt: review.createdAt,
          //         userId: review.userId,
          //       })),
          //     },
          //     variants: {
          //       create: product.variants.map(variant => ({
          //         color: variant.color,
          //         quantity: variant.quantity,
          //         createdAt: variant.createdAt,
          //         images: {
          //           create: variant.images.map(image => ({
          //             imageUrl: image.imageUrl,
          //             type: image.type,
          //             createdAt: image.createdAt,
          //           })),
          //         },
          //       })),
          //     },
          //   })),
          // });
        });

        const { data, error } = await tryCatch(Promise.all(dbPromises));

        if (error) console.error(error);

        return data;
      },
      {
        maxWait: 20000, // 20 seconds to wait for transaction to start
        timeout: 60000, // 60 seconds for transaction to complete
      }
    )
  );

  if (error) {
    console.error(error);
    return null;
  }

  return data;
}
