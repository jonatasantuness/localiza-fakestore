import { Product, Category } from "../types/api";

const BASE_URL = "https://fakestoreapi.com";

// Prefetch para otimização
export const prefetchProducts = async () => {
  try {
    const response = await fetch(`${BASE_URL}/products`, {
      next: { revalidate: 300 }, // 5 minutos de cache no Next.js
    });
    if (!response.ok) throw new Error("Failed to prefetch products");
    return response.json();
  } catch (error) {
    console.warn("Prefetch failed:", error);
    return null;
  }
};

export const api = {
  products: {
    getAll: async (): Promise<Product[]> => {
      const response = await fetch(`${BASE_URL}/products`);
      if (!response.ok) throw new Error("Failed to fetch products");
      return response.json();
    },

    getById: async (id: number): Promise<Product> => {
      const response = await fetch(`${BASE_URL}/products/${id}`);
      if (!response.ok) throw new Error("Failed to fetch product");
      return response.json();
    },

    getByCategory: async (category: string): Promise<Product[]> => {
      const response = await fetch(`${BASE_URL}/products/category/${category}`);
      if (!response.ok) throw new Error("Failed to fetch products by category");
      return response.json();
    },

    getCategories: async (): Promise<Category[]> => {
      const response = await fetch(`${BASE_URL}/products/categories`);
      if (!response.ok) throw new Error("Failed to fetch categories");
      return response.json();
    },
  },
};
