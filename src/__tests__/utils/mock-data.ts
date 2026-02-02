import { Product } from "@/features/products/types/api";

export const mockProduct: Product = {
  id: 1,
  title: "Test Product",
  price: 29.99,
  description: "This is a test product description",
  category: "electronics",
  image: "https://example.com/test-image.jpg",
  rating: {
    rate: 4.5,
    count: 120,
  },
};

export const mockProducts: Product[] = [
  mockProduct,
  {
    id: 2,
    title: "Another Test Product",
    price: 49.99,
    description: "Another test product description",
    category: "clothing",
    image: "https://example.com/test-image-2.jpg",
    rating: {
      rate: 3.8,
      count: 85,
    },
  },
];

export const mockCategories = [
  "electronics",
  "clothing",
  "jewelery",
  "men's clothing",
];
