import { Skeleton, Box } from "@mui/material";
import {
  GridContainer,
  CategoryCard,
  StyledCardContent,
} from "../CategoriesGrid/CategoriesGrid.styles";

export function CategoriesGridSkeleton() {
  return (
    <GridContainer data-testid="categories-grid-skeleton">
      {Array.from({ length: 4 }).map((_, index) => (
        <CategoryCard key={index}>
          <StyledCardContent>
            <Box
              display="flex"
              flexDirection="column"
              alignItems="center"
              width="100%"
            >
              <Skeleton
                variant="circular"
                width={48}
                height={48}
                sx={{ mb: 2 }}
              />
              <Skeleton variant="text" width="80%" height={32} sx={{ mb: 1 }} />
              <Skeleton variant="text" width="100%" height={20} />
            </Box>
          </StyledCardContent>
        </CategoryCard>
      ))}
    </GridContainer>
  );
}
