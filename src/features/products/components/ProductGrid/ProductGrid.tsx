import { memo, useMemo } from "react";
import { Typography, Box, Paper } from "@mui/material";
import { Product } from "../../types/api";
import { ProductCard } from "../ProductCard";
import { Pagination } from "../Pagination";
import { GridContainer } from "./ProductGrid.styles";

interface ProductGridProps {
  products: Product[];
  selectedCategory: string;
  currentPage: number;
  onPageChange: (page: number) => void;
}

const ITEMS_PER_PAGE = 12;

export const ProductGrid = memo(function ProductGrid({
  products,
  selectedCategory,
  currentPage,
  onPageChange,
}: ProductGridProps) {
  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    return products.slice(startIndex, endIndex);
  }, [products, currentPage]);

  if (products.length === 0) {
    return (
      <Paper
        elevation={1}
        sx={{
          borderRadius: 2,
          p: 4,
          backgroundColor: "common.white",
        }}
      >
        <Box
          display="flex"
          flexDirection="column"
          alignItems="center"
          py={8}
          role="status"
          aria-live="polite"
        >
          <Typography variant="h6" color="text.secondary" mb={1}>
            Nenhum produto encontrado
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {selectedCategory
              ? `Não há produtos na categoria "${selectedCategory}"`
              : "Tente ajustar os filtros ou volte mais tarde"}
          </Typography>
        </Box>
      </Paper>
    );
  }

  return (
    <Paper
      elevation={1}
      sx={{
        borderRadius: 2,
        p: 3,
        backgroundColor: "common.white",
      }}
    >
      <Box
        component="section"
        aria-label={`Lista de produtos${selectedCategory ? ` da categoria ${selectedCategory}` : ""}`}
        role="region"
      >
        <GridContainer>
          {paginatedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </GridContainer>

        <Pagination
          currentPage={currentPage}
          totalItems={products.length}
          itemsPerPage={ITEMS_PER_PAGE}
          onPageChange={onPageChange}
        />
      </Box>
    </Paper>
  );
});
