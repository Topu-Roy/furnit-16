import { Suspense } from "react";
import type { Category } from "@/generated/prisma/enums";
import { db } from "@/server/db";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { ShopFilters } from "./_components/filters";
import { ProductCard } from "./_components/product-card";
import { ShopPagination } from "./_components/shop-pagination";

export default async function Shop({ searchParams }: PageProps<"/shop">) {
  return (
    <Suspense fallback={"Loading..."}>
      <AsyncShop searchParams={searchParams} />
    </Suspense>
  );
}

type Props = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

async function AsyncShop({ searchParams }: Props) {
  const params = await searchParams;
  const page = params.page ? parseInt(params.page as string) : 1;
  const category = params.category ?? "ALL";
  const min = params.min ? parseInt(params.min as string) : null;
  const max = params.max ? parseInt(params.max as string) : null;

  const products = await db.product.findMany({
    where: {
      ...(category && category !== "ALL" && { category: category as Category }),
      price: {
        ...(min && { gte: min }),
        ...(max && { lte: max }),
      },
    },
    take: 10,
    skip: (page - 1) * 10,
    orderBy: {
      createdAt: "desc",
    },
    select: {
      id: true,
      title: true,
      description: true,
      price: true,
      discount: true,
      rating: true,
      category: true,
      isLive: true,
      createdAt: true,
      _count: {
        select: {
          reviews: true,
          variants: true,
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
    },
  });

  const totalProducts = await db.product.count({
    where: {
      ...(category && category !== "ALL" && { category: category as Category }),
      price: {
        ...(min && { gte: min }),
        ...(max && { lte: max }),
      },
    },
  });

  return (
    <>
      <Header />
      <div className="container mx-auto">
        <div className="flex items-center justify-center">
          <ShopFilters />
        </div>

        <div className="grid grid-cols-5 gap-4">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="py-8">
          <ShopPagination totalProducts={totalProducts} perPage={10} />
        </div>
      </div>
      <Footer />
    </>
  );
}
