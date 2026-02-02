import { Alert } from "@mui/material";
import { CategoryFilter } from "@/features/products/components/CategoryFilter";
import { ProductGrid } from "@/features/products/components/ProductGrid";
import { ProductGridSkeleton } from "@/features/products/components/ProductGridSkeleton";
import { Product } from "@/features/products/types/api";

interface ProductsContentProps {
  categories: string[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  categoriesLoading: boolean;
  products: Product[];
  currentPage: number;
  onPageChange: (page: number) => void;
  productsLoading: boolean;
  productsError: Error | null;
}

export const ProductsContent = ({
  categories,
  selectedCategory,
  onCategoryChange,
  categoriesLoading,
  products,
  currentPage,
  onPageChange,
  productsLoading,
  productsError,
}: ProductsContentProps) => {
  if (productsError) {
    return (
      <Alert severity="error" role="alert">
        Erro ao carregar produtos. Tente novamente mais tarde.
      </Alert>
    );
  }

  return (
    <>
      <CategoryFilter
        categories={categories}
        selectedCategory={selectedCategory}
        onCategoryChange={onCategoryChange}
        loading={categoriesLoading}
      />

      {productsLoading ? (
        <ProductGridSkeleton />
      ) : (
        <ProductGrid
          products={products}
          selectedCategory={selectedCategory}
          currentPage={currentPage}
          onPageChange={onPageChange}
        />
      )}
    </>
  );
};
