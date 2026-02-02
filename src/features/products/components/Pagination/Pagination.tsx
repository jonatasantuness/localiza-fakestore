import { memo } from "react";
import { Box, Typography } from "@mui/material";
import { ChevronLeft, ChevronRight } from "@mui/icons-material";
import {
  PaginationContainer,
  PageButton,
  NavButton,
} from "./Pagination.styles";

interface PaginationProps {
  currentPage: number;
  totalItems: number;
  itemsPerPage: number;
  onPageChange: (page: number) => void;
}

export const Pagination = memo(function Pagination({
  currentPage,
  totalItems,
  itemsPerPage,
  onPageChange,
}: PaginationProps) {
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  if (totalPages <= 1) return null;

  const getVisiblePages = () => {
    const delta = 2;
    const range = [];
    const rangeWithDots = [];

    for (
      let i = Math.max(2, currentPage - delta);
      i <= Math.min(totalPages - 1, currentPage + delta);
      i++
    ) {
      range.push(i);
    }

    if (currentPage - delta > 2) {
      rangeWithDots.push(1, "...");
    } else {
      rangeWithDots.push(1);
    }

    rangeWithDots.push(...range);

    if (currentPage + delta < totalPages - 1) {
      rangeWithDots.push("...", totalPages);
    } else {
      rangeWithDots.push(totalPages);
    }

    return rangeWithDots;
  };

  return (
    <Box
      display="flex"
      flexDirection="column"
      alignItems="center"
      gap={2}
      mt={4}
      role="navigation"
      aria-label="Navegação de páginas dos produtos"
    >
      <Typography variant="body2" color="text.secondary" aria-live="polite">
        Mostrando {startItem}-{endItem} de {totalItems} produtos
      </Typography>

      <PaginationContainer>
        <NavButton
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          aria-label="Página anterior"
        >
          <ChevronLeft />
        </NavButton>

        {getVisiblePages().map((page, index) =>
          page === "..." ? (
            <Box key={`dots-${index}`} sx={{ px: 1, color: "text.secondary" }}>
              ...
            </Box>
          ) : (
            <PageButton
              key={page}
              active={page === currentPage}
              onClick={() => onPageChange(page as number)}
              aria-label={`Ir para página ${page}`}
              aria-current={page === currentPage ? "page" : undefined}
            >
              {page}
            </PageButton>
          ),
        )}

        <NavButton
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          aria-label="Próxima página"
        >
          <ChevronRight />
        </NavButton>
      </PaginationContainer>
    </Box>
  );
});
