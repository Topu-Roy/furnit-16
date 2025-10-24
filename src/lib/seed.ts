import type { Category, Color, ImageType } from "@/generated/prisma/enums";

const DEFAULT_IMAGE_URL = "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&h=600&fit=crop";
const SECONDARY_IMAGE_URL = "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop";
const userId = "";

// Type definitions matching Prisma schema
export interface SeedImage {
  variantId: string;
  imageUrl: string;
  type: ImageType;
  createdAt: Date;
  updatedAt: Date;
}

export interface SeedVariant {
  quantity: number;
  color: Color;
  images: SeedImage[];
  createdAt: Date;
  updatedAt: Date;
}

export interface SeedProduct {
  title: string;
  description: string;
  isLive: boolean;
  price: number;
  discount?: number;
  rating?: number;
  category: Category;
  variants: SeedVariant[];
  reviews: SeedProductReview[];
  createdAt: Date;
  updatedAt: Date;
}

export interface SeedProductReview {
  userId: string;
  rating: number;
  comment: string;
  createdAt: Date;
  updatedAt: Date;
}

export const seedData: Record<Category, SeedProduct[]> = {
  CHAIR: [
    {
      title: "ErgoSit Pro",
      description: "Ergonomic mesh office chair with lumbar support.",
      isLive: true,
      price: 249.99,
      discount: 10,
      rating: 4.6,
      category: "CHAIR",
      variants: [
        {
          quantity: 50,
          color: "BLACK",
          images: [
            {
              variantId: "chair-1-black",
              imageUrl: DEFAULT_IMAGE_URL,
              type: "DEFAULT",
              createdAt: new Date("2023-04-12T08:00:00Z"),
              updatedAt: new Date("2023-04-12T08:00:00Z"),
            },
            {
              variantId: "chair-1-black",
              imageUrl: SECONDARY_IMAGE_URL,
              type: "SECONDARY",
              createdAt: new Date("2023-04-12T08:05:00Z"),
              updatedAt: new Date("2023-04-12T08:05:00Z"),
            },
          ],
          createdAt: new Date("2023-04-12T08:00:00Z"),
          updatedAt: new Date("2023-04-12T08:00:00Z"),
        },
      ],
      reviews: [
        {
          userId: userId,
          rating: 5,
          comment: "Super comfortable for long work sessions.",
          createdAt: new Date("2023-05-01T10:00:00Z"),
          updatedAt: new Date("2023-05-01T10:00:00Z"),
        },
      ],
      createdAt: new Date("2023-04-12T08:00:00Z"),
      updatedAt: new Date("2023-04-12T08:00:00Z"),
    },
    {
      title: "Nordic Dining Chair",
      description: "Scandinavian-style solid-oak dining chair.",
      isLive: true,
      price: 89.99,
      rating: 4.3,
      category: "CHAIR",
      variants: [
        {
          quantity: 120,
          color: "WHITE",
          images: [
            {
              variantId: "chair-2-white",
              imageUrl: DEFAULT_IMAGE_URL,
              type: "DEFAULT",
              createdAt: new Date("2023-03-20T09:00:00Z"),
              updatedAt: new Date("2023-03-20T09:00:00Z"),
            },
          ],
          createdAt: new Date("2023-03-20T09:00:00Z"),
          updatedAt: new Date("2023-03-20T09:00:00Z"),
        },
      ],
      reviews: [],
      createdAt: new Date("2023-03-20T09:00:00Z"),
      updatedAt: new Date("2023-03-20T09:00:00Z"),
    },
    {
      title: "Velvet Accent Chair",
      description: "Tufted velvet accent chair with gold legs.",
      isLive: true,
      price: 179.0,
      discount: 15,
      rating: 4.7,
      category: "CHAIR",
      variants: [
        {
          quantity: 30,
          color: "GREEN",
          images: [
            {
              variantId: "chair-3-green",
              imageUrl: DEFAULT_IMAGE_URL,
              type: "DEFAULT",
              createdAt: new Date("2023-05-05T14:00:00Z"),
              updatedAt: new Date("2023-05-05T14:00:00Z"),
            },
          ],
          createdAt: new Date("2023-05-05T14:00:00Z"),
          updatedAt: new Date("2023-05-05T14:00:00Z"),
        },
      ],
      reviews: [
        {
          userId: userId,
          rating: 5,
          comment: "Gorgeous color and very sturdy.",
          createdAt: new Date("2023-05-10T16:00:00Z"),
          updatedAt: new Date("2023-05-10T16:00:00Z"),
        },
      ],
      createdAt: new Date("2023-05-05T14:00:00Z"),
      updatedAt: new Date("2023-05-05T14:00:00Z"),
    },
    {
      title: "Foldable Camping Chair",
      description: "Lightweight aluminum camping chair with cup holder.",
      isLive: true,
      price: 34.99,
      rating: 4.1,
      category: "CHAIR",
      variants: [
        {
          quantity: 200,
          color: "BLACK",
          images: [
            {
              variantId: "chair-4-black",
              imageUrl: DEFAULT_IMAGE_URL,
              type: "DEFAULT",
              createdAt: new Date("2023-02-15T11:00:00Z"),
              updatedAt: new Date("2023-02-15T11:00:00Z"),
            },
          ],
          createdAt: new Date("2023-02-15T11:00:00Z"),
          updatedAt: new Date("2023-02-15T11:00:00Z"),
        },
      ],
      reviews: [],
      createdAt: new Date("2023-02-15T11:00:00Z"),
      updatedAt: new Date("2023-02-15T11:00:00Z"),
    },
    {
      title: "Rocking Glider",
      description: "Upholstered rocking glider for nursery or living room.",
      isLive: true,
      price: 299.0,
      discount: 20,
      rating: 4.8,
      category: "CHAIR",
      variants: [
        {
          quantity: 25,
          color: "BROWN",
          images: [
            {
              variantId: "chair-5-brown",
              imageUrl: DEFAULT_IMAGE_URL,
              type: "DEFAULT",
              createdAt: new Date("2023-06-01T07:30:00Z"),
              updatedAt: new Date("2023-06-01T07:30:00Z"),
            },
          ],
          createdAt: new Date("2023-06-01T07:30:00Z"),
          updatedAt: new Date("2023-06-01T07:30:00Z"),
        },
      ],
      reviews: [
        {
          userId: userId,
          rating: 5,
          comment: "Perfect for soothing the baby to sleep.",
          createdAt: new Date("2023-06-10T20:00:00Z"),
          updatedAt: new Date("2023-06-10T20:00:00Z"),
        },
      ],
      createdAt: new Date("2023-06-01T07:30:00Z"),
      updatedAt: new Date("2023-06-01T07:30:00Z"),
    },
  ],
  TABLE: [
    {
      title: "Extendable Dining Table",
      description: "Seats 6-8; solid walnut with hidden leaf.",
      isLive: true,
      price: 649.0,
      rating: 4.5,
      category: "TABLE",
      variants: [
        {
          quantity: 15,
          color: "BROWN",
          images: [
            {
              variantId: "table-1-brown",
              imageUrl: DEFAULT_IMAGE_URL,
              type: "DEFAULT",
              createdAt: new Date("2023-03-25T10:00:00Z"),
              updatedAt: new Date("2023-03-25T10:00:00Z"),
            },
          ],
          createdAt: new Date("2023-03-25T10:00:00Z"),
          updatedAt: new Date("2023-03-25T10:00:00Z"),
        },
      ],
      reviews: [],
      createdAt: new Date("2023-03-25T10:00:00Z"),
      updatedAt: new Date("2023-03-25T10:00:00Z"),
    },
    {
      title: "Minimalist Coffee Table",
      description: "Tempered-glass top with chrome legs.",
      isLive: true,
      price: 189.99,
      discount: 10,
      rating: 4.2,
      category: "TABLE",
      variants: [
        {
          quantity: 40,
          color: "WHITE",
          images: [
            {
              variantId: "table-2-white",
              imageUrl: DEFAULT_IMAGE_URL,
              type: "DEFAULT",
              createdAt: new Date("2023-04-18T13:00:00Z"),
              updatedAt: new Date("2023-04-18T13:00:00Z"),
            },
          ],
          createdAt: new Date("2023-04-18T13:00:00Z"),
          updatedAt: new Date("2023-04-18T13:00:00Z"),
        },
      ],
      reviews: [
        {
          userId: userId,
          rating: 4,
          comment: "Sleek look, but glass shows fingerprints.",
          createdAt: new Date("2023-04-25T09:00:00Z"),
          updatedAt: new Date("2023-04-25T09:00:00Z"),
        },
      ],
      createdAt: new Date("2023-04-18T13:00:00Z"),
      updatedAt: new Date("2023-04-18T13:00:00Z"),
    },
    {
      title: "Standing Desk",
      description: "Electric height-adjustable desk, 48x30 inches.",
      isLive: true,
      price: 399.0,
      rating: 4.7,
      category: "TABLE",
      variants: [
        {
          quantity: 22,
          color: "BLACK",
          images: [
            {
              variantId: "table-3-black",
              imageUrl: DEFAULT_IMAGE_URL,
              type: "DEFAULT",
              createdAt: new Date("2023-05-12T07:00:00Z"),
              updatedAt: new Date("2023-05-12T07:00:00Z"),
            },
          ],
          createdAt: new Date("2023-05-12T07:00:00Z"),
          updatedAt: new Date("2023-05-12T07:00:00Z"),
        },
      ],
      reviews: [
        {
          userId: userId,
          rating: 5,
          comment: "Game-changer for my back pain.",
          createdAt: new Date("2023-05-20T11:00:00Z"),
          updatedAt: new Date("2023-05-20T11:00:00Z"),
        },
      ],
      createdAt: new Date("2023-05-12T07:00:00Z"),
      updatedAt: new Date("2023-05-12T07:00:00Z"),
    },
    {
      title: "Kids Play Table",
      description: "Rounded-edge table with built-in storage bins.",
      isLive: true,
      price: 79.99,
      discount: 5,
      rating: 4.4,
      category: "TABLE",
      variants: [
        {
          quantity: 60,
          color: "GREEN",
          images: [
            {
              variantId: "table-4-green",
              imageUrl: DEFAULT_IMAGE_URL,
              type: "DEFAULT",
              createdAt: new Date("2023-01-30T10:30:00Z"),
              updatedAt: new Date("2023-01-30T10:30:00Z"),
            },
          ],
          createdAt: new Date("2023-01-30T10:30:00Z"),
          updatedAt: new Date("2023-01-30T10:30:00Z"),
        },
      ],
      reviews: [],
      createdAt: new Date("2023-01-30T10:30:00Z"),
      updatedAt: new Date("2023-01-30T10:30:00Z"),
    },
    {
      title: "Industrial Side Table",
      description: "Metal frame with reclaimed-wood top.",
      isLive: true,
      price: 99.0,
      rating: 4.3,
      category: "TABLE",
      variants: [
        {
          quantity: 35,
          color: "BROWN",
          images: [
            {
              variantId: "table-5-brown",
              imageUrl: DEFAULT_IMAGE_URL,
              type: "DEFAULT",
              createdAt: new Date("2023-02-28T15:00:00Z"),
              updatedAt: new Date("2023-02-28T15:00:00Z"),
            },
          ],
          createdAt: new Date("2023-02-28T15:00:00Z"),
          updatedAt: new Date("2023-02-28T15:00:00Z"),
        },
      ],
      reviews: [],
      createdAt: new Date("2023-02-28T15:00:00Z"),
      updatedAt: new Date("2023-02-28T15:00:00Z"),
    },
  ],
  BED: [
    {
      title: "King Storage Bed",
      description: "Upholstered frame with four deep drawers.",
      isLive: true,
      price: 899.0,
      discount: 12,
      rating: 4.6,
      category: "BED",
      variants: [
        {
          quantity: 10,
          color: "WHITE",
          images: [
            {
              variantId: "bed-1-white",
              imageUrl: DEFAULT_IMAGE_URL,
              type: "DEFAULT",
              createdAt: new Date("2023-03-10T09:00:00Z"),
              updatedAt: new Date("2023-03-10T09:00:00Z"),
            },
          ],
          createdAt: new Date("2023-03-10T09:00:00Z"),
          updatedAt: new Date("2023-03-10T09:00:00Z"),
        },
      ],
      reviews: [
        {
          userId: userId,
          rating: 5,
          comment: "Huge storage and looks elegant.",
          createdAt: new Date("2023-03-20T18:00:00Z"),
          updatedAt: new Date("2023-03-20T18:00:00Z"),
        },
      ],
      createdAt: new Date("2023-03-10T09:00:00Z"),
      updatedAt: new Date("2023-03-10T09:00:00Z"),
    },
    {
      title: "Metal Platform Bed",
      description: "Minimalist black steel frame, no boxspring needed.",
      isLive: true,
      price: 249.99,
      rating: 4.4,
      category: "BED",
      variants: [
        {
          quantity: 45,
          color: "BLACK",
          images: [
            {
              variantId: "bed-2-black",
              imageUrl: DEFAULT_IMAGE_URL,
              type: "DEFAULT",
              createdAt: new Date("2023-04-05T11:00:00Z"),
              updatedAt: new Date("2023-04-05T11:00:00Z"),
            },
          ],
          createdAt: new Date("2023-04-05T11:00:00Z"),
          updatedAt: new Date("2023-04-05T11:00:00Z"),
        },
      ],
      reviews: [],
      createdAt: new Date("2023-04-05T11:00:00Z"),
      updatedAt: new Date("2023-04-05T11:00:00Z"),
    },
    {
      title: "Queen Canopy Bed",
      description: "Romantic canopy design in solid pine.",
      isLive: true,
      price: 549.0,
      discount: 8,
      rating: 4.5,
      category: "BED",
      variants: [
        {
          quantity: 18,
          color: "BROWN",
          images: [
            {
              variantId: "bed-3-brown",
              imageUrl: DEFAULT_IMAGE_URL,
              type: "DEFAULT",
              createdAt: new Date("2023-05-22T08:00:00Z"),
              updatedAt: new Date("2023-05-22T08:00:00Z"),
            },
          ],
          createdAt: new Date("2023-05-22T08:00:00Z"),
          updatedAt: new Date("2023-05-22T08:00:00Z"),
        },
      ],
      reviews: [
        {
          userId: userId,
          rating: 5,
          comment: "Transforms the bedroom into a retreat.",
          createdAt: new Date("2023-06-01T14:00:00Z"),
          updatedAt: new Date("2023-06-01T14:00:00Z"),
        },
      ],
      createdAt: new Date("2023-05-22T08:00:00Z"),
      updatedAt: new Date("2023-05-22T08:00:00Z"),
    },
    {
      title: "Kids Twin Bed",
      description: "Low-profile house-shaped frame in fun colors.",
      isLive: true,
      price: 199.0,
      rating: 4.3,
      category: "BED",
      variants: [
        {
          quantity: 30,
          color: "WHITE",
          images: [
            {
              variantId: "bed-4-white",
              imageUrl: DEFAULT_IMAGE_URL,
              type: "DEFAULT",
              createdAt: new Date("2023-01-15T10:00:00Z"),
              updatedAt: new Date("2023-01-15T10:00:00Z"),
            },
          ],
          createdAt: new Date("2023-01-15T10:00:00Z"),
          updatedAt: new Date("2023-01-15T10:00:00Z"),
        },
      ],
      reviews: [],
      createdAt: new Date("2023-01-15T10:00:00Z"),
      updatedAt: new Date("2023-01-15T10:00:00Z"),
    },
    {
      title: "Adjustable Sofa Bed",
      description: "Folds from sofa to guest bed in seconds.",
      isLive: true,
      price: 349.99,
      discount: 15,
      rating: 4.2,
      category: "BED",
      variants: [
        {
          quantity: 25,
          color: "GREEN",
          images: [
            {
              variantId: "bed-5-green",
              imageUrl: DEFAULT_IMAGE_URL,
              type: "DEFAULT",
              createdAt: new Date("2023-06-10T12:00:00Z"),
              updatedAt: new Date("2023-06-10T12:00:00Z"),
            },
          ],
          createdAt: new Date("2023-06-10T12:00:00Z"),
          updatedAt: new Date("2023-06-10T12:00:00Z"),
        },
      ],
      reviews: [],
      createdAt: new Date("2023-06-10T12:00:00Z"),
      updatedAt: new Date("2023-06-10T12:00:00Z"),
    },
  ],
  SOFA: [
    {
      title: "3-Seat Linen Sofa",
      description: "Soft linen upholstery, removable cushions.",
      isLive: true,
      price: 699.0,
      rating: 4.5,
      category: "SOFA",
      variants: [
        {
          quantity: 20,
          color: "WHITE",
          images: [
            {
              variantId: "sofa-1-white",
              imageUrl: DEFAULT_IMAGE_URL,
              type: "DEFAULT",
              createdAt: new Date("2023-03-18T09:00:00Z"),
              updatedAt: new Date("2023-03-18T09:00:00Z"),
            },
          ],
          createdAt: new Date("2023-03-18T09:00:00Z"),
          updatedAt: new Date("2023-03-18T09:00:00Z"),
        },
      ],
      reviews: [
        {
          userId: userId,
          rating: 4,
          comment: "Great value, fabric feels premium.",
          createdAt: new Date("2023-03-25T16:00:00Z"),
          updatedAt: new Date("2023-03-25T16:00:00Z"),
        },
      ],
      createdAt: new Date("2023-03-18T09:00:00Z"),
      updatedAt: new Date("2023-03-18T09:00:00Z"),
    },
    {
      title: "Leather Recliner Sectional",
      description: "Top-grain leather with power recline.",
      isLive: true,
      price: 1899.0,
      discount: 10,
      rating: 4.8,
      category: "SOFA",
      variants: [
        {
          quantity: 8,
          color: "BLACK",
          images: [
            {
              variantId: "sofa-2-black",
              imageUrl: DEFAULT_IMAGE_URL,
              type: "DEFAULT",
              createdAt: new Date("2023-04-20T10:00:00Z"),
              updatedAt: new Date("2023-04-20T10:00:00Z"),
            },
          ],
          createdAt: new Date("2023-04-20T10:00:00Z"),
          updatedAt: new Date("2023-04-20T10:00:00Z"),
        },
      ],
      reviews: [
        {
          userId: userId,
          rating: 5,
          comment: "Like sitting in a luxury theater.",
          createdAt: new Date("2023-04-28T19:00:00Z"),
          updatedAt: new Date("2023-04-28T19:00:00Z"),
        },
      ],
      createdAt: new Date("2023-04-20T10:00:00Z"),
      updatedAt: new Date("2023-04-20T10:00:00Z"),
    },
    {
      title: "Velvet Loveseat",
      description: "Compact tufted loveseat for small spaces.",
      isLive: true,
      price: 449.0,
      rating: 4.4,
      category: "SOFA",
      variants: [
        {
          quantity: 35,
          color: "GREEN",
          images: [
            {
              variantId: "sofa-3-green",
              imageUrl: DEFAULT_IMAGE_URL,
              type: "DEFAULT",
              createdAt: new Date("2023-05-15T11:00:00Z"),
              updatedAt: new Date("2023-05-15T11:00:00Z"),
            },
          ],
          createdAt: new Date("2023-05-15T11:00:00Z"),
          updatedAt: new Date("2023-05-15T11:00:00Z"),
        },
      ],
      reviews: [],
      createdAt: new Date("2023-05-15T11:00:00Z"),
      updatedAt: new Date("2023-05-15T11:00:00Z"),
    },
    {
      title: "Sleeper Sofa",
      description: "Pull-out queen mattress for guests.",
      isLive: true,
      price: 799.99,
      discount: 12,
      rating: 4.3,
      category: "SOFA",
      variants: [
        {
          quantity: 15,
          color: "BROWN",
          images: [
            {
              variantId: "sofa-4-brown",
              imageUrl: DEFAULT_IMAGE_URL,
              type: "DEFAULT",
              createdAt: new Date("2023-02-10T08:00:00Z"),
              updatedAt: new Date("2023-02-10T08:00:00Z"),
            },
          ],
          createdAt: new Date("2023-02-10T08:00:00Z"),
          updatedAt: new Date("2023-02-10T08:00:00Z"),
        },
      ],
      reviews: [],
      createdAt: new Date("2023-02-10T08:00:00Z"),
      updatedAt: new Date("2023-02-10T08:00:00Z"),
    },
    {
      title: "Outdoor Patio Sofa",
      description: "All-weather wicker with washable cushions.",
      isLive: true,
      price: 599.0,
      rating: 4.2,
      category: "SOFA",
      variants: [
        {
          quantity: 28,
          color: "RED",
          images: [
            {
              variantId: "sofa-5-red",
              imageUrl: DEFAULT_IMAGE_URL,
              type: "DEFAULT",
              createdAt: new Date("2023-06-05T13:00:00Z"),
              updatedAt: new Date("2023-06-05T13:00:00Z"),
            },
          ],
          createdAt: new Date("2023-06-05T13:00:00Z"),
          updatedAt: new Date("2023-06-05T13:00:00Z"),
        },
      ],
      reviews: [
        {
          userId: userId,
          rating: 4,
          comment: "Bright color hasn’t faded at all this summer.",
          createdAt: new Date("2023-07-01T17:00:00Z"),
          updatedAt: new Date("2023-07-01T17:00:00Z"),
        },
      ],
      createdAt: new Date("2023-06-05T13:00:00Z"),
      updatedAt: new Date("2023-06-05T13:00:00Z"),
    },
  ],
  WARDROBE: [
    {
      title: "3-Door Mirrored Wardrobe",
      description: "Full-length mirrors and adjustable shelves.",
      isLive: true,
      price: 449.0,
      rating: 4.4,
      category: "WARDROBE",
      variants: [
        {
          quantity: 12,
          color: "WHITE",
          images: [
            {
              variantId: "wardrobe-1-white",
              imageUrl: DEFAULT_IMAGE_URL,
              type: "DEFAULT",
              createdAt: new Date("2023-03-28T09:00:00Z"),
              updatedAt: new Date("2023-03-28T09:00:00Z"),
            },
          ],
          createdAt: new Date("2023-03-28T09:00:00Z"),
          updatedAt: new Date("2023-03-28T09:00:00Z"),
        },
      ],
      reviews: [],
      createdAt: new Date("2023-03-28T09:00:00Z"),
      updatedAt: new Date("2023-03-28T09:00:00Z"),
    },
    {
      title: "Open Clothes Rack",
      description: "Industrial pipe-style rack with shoe shelf.",
      isLive: true,
      price: 89.99,
      discount: 5,
      rating: 4.1,
      category: "WARDROBE",
      variants: [
        {
          quantity: 50,
          color: "BLACK",
          images: [
            {
              variantId: "wardrobe-2-black",
              imageUrl: DEFAULT_IMAGE_URL,
              type: "DEFAULT",
              createdAt: new Date("2023-04-15T10:00:00Z"),
              updatedAt: new Date("2023-04-15T10:00:00Z"),
            },
          ],
          createdAt: new Date("2023-04-15T10:00:00Z"),
          updatedAt: new Date("2023-04-15T10:00:00Z"),
        },
      ],
      reviews: [],
      createdAt: new Date("2023-04-15T10:00:00Z"),
      updatedAt: new Date("2023-04-15T10:00:00Z"),
    },
    {
      title: "Sliding-Door Closet",
      description: "Space-saving sliding doors in oak finish.",
      isLive: true,
      price: 649.0,
      discount: 10,
      rating: 4.5,
      category: "WARDROBE",
      variants: [
        {
          quantity: 10,
          color: "BROWN",
          images: [
            {
              variantId: "wardrobe-3-brown",
              imageUrl: DEFAULT_IMAGE_URL,
              type: "DEFAULT",
              createdAt: new Date("2023-05-08T08:00:00Z"),
              updatedAt: new Date("2023-05-08T08:00:00Z"),
            },
          ],
          createdAt: new Date("2023-05-08T08:00:00Z"),
          updatedAt: new Date("2023-05-08T08:00:00Z"),
        },
      ],
      reviews: [
        {
          userId: userId,
          rating: 5,
          comment: "Doors glide smoothly and interior is roomy.",
          createdAt: new Date("2023-05-15T19:00:00Z"),
          updatedAt: new Date("2023-05-15T19:00:00Z"),
        },
      ],
      createdAt: new Date("2023-05-08T08:00:00Z"),
      updatedAt: new Date("2023-05-08T08:00:00Z"),
    },
    {
      title: "Fabric Wardrobe Closet",
      description: "Lightweight non-woven fabric cover, zipper closure.",
      isLive: true,
      price: 49.99,
      rating: 3.9,
      category: "WARDROBE",
      variants: [
        {
          quantity: 100,
          color: "RED",
          images: [
            {
              variantId: "wardrobe-4-red",
              imageUrl: DEFAULT_IMAGE_URL,
              type: "DEFAULT",
              createdAt: new Date("2023-02-20T11:00:00Z"),
              updatedAt: new Date("2023-02-20T11:00:00Z"),
            },
          ],
          createdAt: new Date("2023-02-20T11:00:00Z"),
          updatedAt: new Date("2023-02-20T11:00:00Z"),
        },
      ],
      reviews: [],
      createdAt: new Date("2023-02-20T11:00:00Z"),
      updatedAt: new Date("2023-02-20T11:00:00Z"),
    },
    {
      title: "Corner Wardrobe Unit",
      description: "Triangle design to maximize corner space.",
      isLive: true,
      price: 379.0,
      rating: 4.3,
      category: "WARDROBE",
      variants: [
        {
          quantity: 16,
          color: "WHITE",
          images: [
            {
              variantId: "wardrobe-5-white",
              imageUrl: DEFAULT_IMAGE_URL,
              type: "DEFAULT",
              createdAt: new Date("2023-06-12T09:30:00Z"),
              updatedAt: new Date("2023-06-12T09:30:00Z"),
            },
          ],
          createdAt: new Date("2023-06-12T09:30:00Z"),
          updatedAt: new Date("2023-06-12T09:30:00Z"),
        },
      ],
      reviews: [],
      createdAt: new Date("2023-06-12T09:30:00Z"),
      updatedAt: new Date("2023-06-12T09:30:00Z"),
    },
  ],
  RACK: [
    {
      title: "5-Tier Bamboo Shelf",
      description: "Eco-friendly bamboo, 5 open tiers.",
      isLive: true,
      price: 59.99,
      rating: 4.3,
      category: "RACK",
      variants: [
        {
          quantity: 70,
          color: "BROWN",
          images: [
            {
              variantId: "rack-1-brown",
              imageUrl: DEFAULT_IMAGE_URL,
              type: "DEFAULT",
              createdAt: new Date("2023-03-30T10:00:00Z"),
              updatedAt: new Date("2023-03-30T10:00:00Z"),
            },
          ],
          createdAt: new Date("2023-03-30T10:00:00Z"),
          updatedAt: new Date("2023-03-30T10:00:00Z"),
        },
      ],
      reviews: [],
      createdAt: new Date("2023-03-30T10:00:00Z"),
      updatedAt: new Date("2023-03-30T10:00:00Z"),
    },
    {
      title: "Wall-Mounted Bike Rack",
      description: "Fold-up design holds 2 bikes securely.",
      isLive: true,
      price: 79.0,
      discount: 8,
      rating: 4.5,
      category: "RACK",
      variants: [
        {
          quantity: 45,
          color: "BLACK",
          images: [
            {
              variantId: "rack-2-black",
              imageUrl: DEFAULT_IMAGE_URL,
              type: "DEFAULT",
              createdAt: new Date("2023-04-25T11:00:00Z"),
              updatedAt: new Date("2023-04-25T11:00:00Z"),
            },
          ],
          createdAt: new Date("2023-04-25T11:00:00Z"),
          updatedAt: new Date("2023-04-25T11:00:00Z"),
        },
      ],
      reviews: [
        {
          userId: userId,
          rating: 5,
          comment: "Saved so much garage space.",
          createdAt: new Date("2023-05-01T07:00:00Z"),
          updatedAt: new Date("2023-05-01T07:00:00Z"),
        },
      ],
      createdAt: new Date("2023-04-25T11:00:00Z"),
      updatedAt: new Date("2023-04-25T11:00:00Z"),
    },
    {
      title: "Kitchen Spice Rack",
      description: "Countertop 2-tier rack with 16 glass jars included.",
      isLive: true,
      price: 39.99,
      rating: 4.2,
      category: "RACK",
      variants: [
        {
          quantity: 90,
          color: "WHITE",
          images: [
            {
              variantId: "rack-3-white",
              imageUrl: DEFAULT_IMAGE_URL,
              type: "DEFAULT",
              createdAt: new Date("2023-05-18T09:00:00Z"),
              updatedAt: new Date("2023-05-18T09:00:00Z"),
            },
          ],
          createdAt: new Date("2023-05-18T09:00:00Z"),
          updatedAt: new Date("2023-05-18T09:00:00Z"),
        },
      ],
      reviews: [],
      createdAt: new Date("2023-05-18T09:00:00Z"),
      updatedAt: new Date("2023-05-18T09:00:00Z"),
    },
    {
      title: "Modular Cube Storage",
      description: "6-cube organizer, stackable and expandable.",
      isLive: true,
      price: 69.0,
      discount: 10,
      rating: 4.4,
      category: "RACK",
      variants: [
        {
          quantity: 55,
          color: "RED",
          images: [
            {
              variantId: "rack-4-red",
              imageUrl: DEFAULT_IMAGE_URL,
              type: "DEFAULT",
              createdAt: new Date("2023-02-05T14:00:00Z"),
              updatedAt: new Date("2023-02-05T14:00:00Z"),
            },
          ],
          createdAt: new Date("2023-02-05T14:00:00Z"),
          updatedAt: new Date("2023-02-05T14:00:00Z"),
        },
      ],
      reviews: [],
      createdAt: new Date("2023-02-05T14:00:00Z"),
      updatedAt: new Date("2023-02-05T14:00:00Z"),
    },
    {
      title: "Over-Door Towel Rack",
      description: "Chrome-plated rack with 3 swing arms.",
      isLive: true,
      price: 24.99,
      rating: 4.0,
      category: "RACK",
      variants: [
        {
          quantity: 150,
          color: "WHITE",
          images: [
            {
              variantId: "rack-5-white",
              imageUrl: DEFAULT_IMAGE_URL,
              type: "DEFAULT",
              createdAt: new Date("2023-06-20T08:15:00Z"),
              updatedAt: new Date("2023-06-20T08:15:00Z"),
            },
          ],
          createdAt: new Date("2023-06-20T08:15:00Z"),
          updatedAt: new Date("2023-06-20T08:15:00Z"),
        },
      ],
      reviews: [],
      createdAt: new Date("2023-06-20T08:15:00Z"),
      updatedAt: new Date("2023-06-20T08:15:00Z"),
    },
  ],
  LAMP: [
    {
      title: "Arc Floor Lamp",
      description: "Marble base with adjustable arc and dome shade.",
      isLive: true,
      price: 189.0,
      rating: 4.6,
      category: "LAMP",
      variants: [
        {
          quantity: 25,
          color: "BLACK",
          images: [
            {
              variantId: "lamp-1-black",
              imageUrl: DEFAULT_IMAGE_URL,
              type: "DEFAULT",
              createdAt: new Date("2023-03-22T10:00:00Z"),
              updatedAt: new Date("2023-03-22T10:00:00Z"),
            },
          ],
          createdAt: new Date("2023-03-22T10:00:00Z"),
          updatedAt: new Date("2023-03-22T10:00:00Z"),
        },
      ],
      reviews: [
        {
          userId: userId,
          rating: 5,
          comment: "Perfect reading light over my sofa.",
          createdAt: new Date("2023-03-30T20:00:00Z"),
          updatedAt: new Date("2023-03-30T20:00:00Z"),
        },
      ],
      createdAt: new Date("2023-03-22T10:00:00Z"),
      updatedAt: new Date("2023-03-22T10:00:00Z"),
    },
    {
      title: "Touch Table Lamp",
      description: "3-way touch control, fabric drum shade.",
      isLive: true,
      price: 49.99,
      discount: 5,
      rating: 4.3,
      category: "LAMP",
      variants: [
        {
          quantity: 80,
          color: "WHITE",
          images: [
            {
              variantId: "lamp-2-white",
              imageUrl: DEFAULT_IMAGE_URL,
              type: "DEFAULT",
              createdAt: new Date("2023-04-10T09:00:00Z"),
              updatedAt: new Date("2023-04-10T09:00:00Z"),
            },
          ],
          createdAt: new Date("2023-04-10T09:00:00Z"),
          updatedAt: new Date("2023-04-10T09:00:00Z"),
        },
      ],
      reviews: [],
      createdAt: new Date("2023-04-10T09:00:00Z"),
      updatedAt: new Date("2023-04-10T09:00:00Z"),
    },
    {
      title: "Pendant Light Trio",
      description: "Set of 3 hanging pendants over kitchen island.",
      isLive: true,
      price: 129.0,
      rating: 4.4,
      category: "LAMP",
      variants: [
        {
          quantity: 40,
          color: "BLACK",
          images: [
            {
              variantId: "lamp-3-black",
              imageUrl: DEFAULT_IMAGE_URL,
              type: "DEFAULT",
              createdAt: new Date("2023-05-02T11:00:00Z"),
              updatedAt: new Date("2023-05-02T11:00:00Z"),
            },
          ],
          createdAt: new Date("2023-05-02T11:00:00Z"),
          updatedAt: new Date("2023-05-02T11:00:00Z"),
        },
      ],
      reviews: [],
      createdAt: new Date("2023-05-02T11:00:00Z"),
      updatedAt: new Date("2023-05-02T11:00:00Z"),
    },
    {
      title: "LED Desk Lamp",
      description: "Adjustable arm with USB charging port.",
      isLive: true,
      price: 39.0,
      discount: 10,
      rating: 4.5,
      category: "LAMP",
      variants: [
        {
          quantity: 120,
          color: "WHITE",
          images: [
            {
              variantId: "lamp-4-white",
              imageUrl: DEFAULT_IMAGE_URL,
              type: "DEFAULT",
              createdAt: new Date("2023-01-25T08:00:00Z"),
              updatedAt: new Date("2023-01-25T08:00:00Z"),
            },
          ],
          createdAt: new Date("2023-01-25T08:00:00Z"),
          updatedAt: new Date("2023-01-25T08:00:00Z"),
        },
      ],
      reviews: [
        {
          userId: userId,
          rating: 5,
          comment: "Bright and the USB port is super handy.",
          createdAt: new Date("2023-02-01T10:00:00Z"),
          updatedAt: new Date("2023-02-01T10:00:00Z"),
        },
      ],
      createdAt: new Date("2023-01-25T08:00:00Z"),
      updatedAt: new Date("2023-01-25T08:00:00Z"),
    },
    {
      title: "Smart RGB Lamp",
      description: "Wi-Fi enabled, millions of colors via app.",
      isLive: true,
      price: 69.99,
      rating: 4.1,
      category: "LAMP",
      variants: [
        {
          quantity: 60,
          color: "RED",
          images: [
            {
              variantId: "lamp-5-red",
              imageUrl: DEFAULT_IMAGE_URL,
              type: "DEFAULT",
              createdAt: new Date("2023-06-25T09:00:00Z"),
              updatedAt: new Date("2023-06-25T09:00:00Z"),
            },
          ],
          createdAt: new Date("2023-06-25T09:00:00Z"),
          updatedAt: new Date("2023-06-25T09:00:00Z"),
        },
      ],
      reviews: [],
      createdAt: new Date("2023-06-25T09:00:00Z"),
      updatedAt: new Date("2023-06-25T09:00:00Z"),
    },
  ],
};
