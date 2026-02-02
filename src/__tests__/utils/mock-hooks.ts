import { mockProducts } from "./mock-data";

export const mockUseProducts = {
  data: {
    products: mockProducts,
    totalPages: 1,
  },
  isLoading: false,
  error: null,
};

export const mockUseCategories = {
  data: ["electronics", "clothing", "jewelery"],
  isLoading: false,
  error: null,
};

export const mockUseProduct = {
  data: mockProducts[0],
  isLoading: false,
  error: null,
};
