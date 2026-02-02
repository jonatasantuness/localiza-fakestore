"use client";

import { Typography } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { getCategoriesWithIcons } from "./data";
import {
  GridContainer,
  CategoryCard,
  StyledCardContent,
  IconWrapper,
} from "./CategoriesGrid.styles";
import { CategoriesGridSkeleton } from "../CategoriesGridSkeleton";
import { PageLoading } from "../PageLoading";

export function CategoriesGrid() {
  const router = useRouter();
  const [loadingCategory, setLoadingCategory] = useState<string | null>(null);

  const { data: categories = [], isLoading } = useQuery({
    queryKey: ["categories-with-icons"],
    queryFn: getCategoriesWithIcons,
    staleTime: 5 * 60 * 1000,
  });

  const handleCategoryClick = (categoryName: string) => {
    setLoadingCategory(categoryName);
    if (typeof window !== "undefined" && window.startNavigationLoading) {
      window.startNavigationLoading();
    }
    const url = `/sorvetes?category=${encodeURIComponent(categoryName)}`;
    router.prefetch(url);
    router.push(url);
  };

  if (isLoading) {
    return <CategoriesGridSkeleton />;
  }

  return (
    <>
      {loadingCategory && <PageLoading />}

      <GridContainer
        component="section"
        aria-labelledby="categories-heading"
        data-testid="categories-grid"
      >
        {categories.map((category, index) => {
          const IconComponent = category.icon;
          const isLoading = loadingCategory === category.name;

          return (
            <CategoryCard
              key={category.name}
              role="button"
              tabIndex={0}
              data-testid={`category-card-${index}`}
              aria-describedby={`category-desc-${index}`}
              aria-label={`Explorar categoria ${category.displayName}`}
              onClick={() => handleCategoryClick(category.name)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleCategoryClick(category.name);
                }
              }}
              sx={{
                opacity: isLoading ? 0.7 : 1,
                pointerEvents: loadingCategory ? "none" : "auto",
              }}
            >
              <StyledCardContent>
                <IconWrapper>
                  <IconComponent />
                </IconWrapper>

                <Typography
                  variant="h6"
                  component="h3"
                  gutterBottom
                  sx={{ fontWeight: 600, color: "text.primary" }}
                >
                  {category.displayName}
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  id={`category-desc-${index}`}
                >
                  {category.description}
                </Typography>
              </StyledCardContent>
            </CategoryCard>
          );
        })}
      </GridContainer>
    </>
  );
}
