export interface ProductVariant {
  id: string;
  name: string;
  stock: number;
  imageUrls?: string[];
  primaryImageIndex?: number;
}

export interface Review {
  rating: number;
  date: string;
  reviewerName?: string;
  comment: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  quantity: number;
  defaultImageUrl?: string;
  imageUrls?: string[];
  description: string;
  category: string;
  variants: ProductVariant[];
  reviews: Review[];
  sku: string;
  weight: number;
  dimensions: {
    length: number;
    width: number;
    height: number;
  };
  inventory: number;
  reorderThreshold: number;
  manufacturingDate: string;
  warranty: {
    duration: number;
    terms: string;
  };
  tags: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedVariant?: ProductVariant;
}
