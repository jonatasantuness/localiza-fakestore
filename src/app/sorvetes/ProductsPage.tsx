"use client";

import { Container } from "@mui/material";
import { MainLayout } from "@/components/layout/MainLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { ProductsContent } from "@/features/products/components/ProductsContent";
import { useProductsPage } from "@/features/products/hooks/useProductsPage";

export default function ProductsPage() {
  const {
    selectedCategory,
    currentPage,
    categories,
    filteredProducts,
    productsLoading,
    categoriesLoading,
    productsError,
    handleCategoryChange,
    handlePageChange,
  } = useProductsPage();

  return (
    <MainLayout>
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <PageHeader
          title="Catálogo de Produtos"
          subtitle="Confira a nossa seleção de produtos com qualidade excepcional e os melhores preços."
        />

        <ProductsContent
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={handleCategoryChange}
          categoriesLoading={categoriesLoading}
          products={filteredProducts}
          currentPage={currentPage}
          onPageChange={handlePageChange}
          productsLoading={productsLoading}
          productsError={productsError}
        />
      </Container>
    </MainLayout>
  );
}
