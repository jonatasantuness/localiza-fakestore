// Components
export { ProductCard } from "./components/ProductCard";
export { ProductGrid } from "./components/ProductGrid";
export { ProductGridSkeleton } from "./components/ProductGridSkeleton";
export { CategoryFilter } from "./components/CategoryFilter";
export { Pagination } from "./components/Pagination";
export { ProductDetails } from "./components/ProductDetails";

// Hooks
export {
  useProducts,
  useProduct,
  useCategories,
  useProductsByCategory,
} from "./hooks/useProducts";

// Types
export type { Product, Category } from "./types/api";

// Services
export { api } from "./services/api";

// Data
export { mockSpecifications } from "./data/mockData";
