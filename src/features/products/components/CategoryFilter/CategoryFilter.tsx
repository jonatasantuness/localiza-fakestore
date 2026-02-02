import { memo } from "react";
import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Box,
  Skeleton,
  SelectChangeEvent,
} from "@mui/material";
import { Category } from "../../types/api";

interface CategoryFilterProps {
  categories: Category[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  loading: boolean;
}

export const CategoryFilter = memo(function CategoryFilter({
  categories,
  selectedCategory,
  onCategoryChange,
  loading,
}: CategoryFilterProps) {
  const handleChange = (event: SelectChangeEvent) => {
    onCategoryChange(event.target.value);
  };

  const formatCategoryLabel = (category: string) => {
    return category.charAt(0).toUpperCase() + category.slice(1);
  };

  if (loading) {
    return (
      <Box mb={4}>
        <Skeleton variant="rectangular" width={200} height={56} />
      </Box>
    );
  }

  return (
    <Box mb={4}>
      <FormControl
        size="medium"
        sx={{ minWidth: 200 }}
        aria-label="Filtrar produtos por categoria"
      >
        <InputLabel id="category-filter-label">Categoria</InputLabel>
        <Select
          labelId="category-filter-label"
          id="category-filter"
          value={selectedCategory}
          label="Categoria"
          onChange={handleChange}
          aria-describedby="category-filter-helper"
        >
          <MenuItem value="">
            <em>Todas as categorias</em>
          </MenuItem>
          {categories.map((category) => (
            <MenuItem key={category} value={category}>
              {formatCategoryLabel(category)}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </Box>
  );
});
