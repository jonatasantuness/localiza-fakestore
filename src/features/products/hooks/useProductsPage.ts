import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useProducts, useCategories } from "./useProducts";

export const useProductsPage = () => {
  const searchParams = useSearchParams();
  const categoryFromUrl = searchParams.get("category") || "";

  const [selectedCategory, setSelectedCategory] =
    useState<string>(categoryFromUrl);
  const [currentPage, setCurrentPage] = useState<number>(1);

  useEffect(() => {
    setSelectedCategory(categoryFromUrl);
  }, [categoryFromUrl]);

  const {
    data: products,
    isLoading: productsLoading,
    error: productsError,
  } = useProducts();

  const { data: categories, isLoading: categoriesLoading } = useCategories();

  const filteredProducts = useMemo(() => {
    if (!products) return [];
    if (!selectedCategory) return products;
    return products.filter((product) => product.category === selectedCategory);
  }, [products, selectedCategory]);

  const resetPage = () => setCurrentPage(1);

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    resetPage();
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return {
    // State
    selectedCategory,
    currentPage,

    // Data
    products,
    categories: categories || [],
    filteredProducts,

    // Loading states
    productsLoading,
    categoriesLoading,

    // Error states
    productsError,

    // Handlers
    handleCategoryChange,
    handlePageChange,
  };
};
