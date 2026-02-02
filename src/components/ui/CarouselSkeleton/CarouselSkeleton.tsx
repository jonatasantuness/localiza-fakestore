import { Skeleton, Box } from "@mui/material";

export function CarouselSkeleton() {
  return (
    <Box
      sx={{
        width: "100%",
        height: 400,
        borderRadius: 2,
        overflow: "hidden",
      }}
      data-testid="carousel-skeleton"
    >
      <Skeleton
        variant="rectangular"
        width="100%"
        height="100%"
        animation="wave"
        sx={{ borderRadius: 2 }}
      />
    </Box>
  );
}
