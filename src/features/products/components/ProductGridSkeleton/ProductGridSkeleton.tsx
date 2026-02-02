import { Card, CardContent, Skeleton, Box, Paper } from "@mui/material";
import { SkeletonGridContainer } from "./ProductGridSkeleton.styles";

export function ProductGridSkeleton() {
  return (
    <Paper
      elevation={1}
      sx={{
        borderRadius: 2,
        p: 3,
        backgroundColor: "common.white",
      }}
    >
      <Box role="status" aria-label="Carregando produtos">
        <SkeletonGridContainer>
          {Array.from({ length: 12 }).map((_, index) => (
            <Card
              key={index}
              sx={{
                display: "flex",
                flexDirection: "column",
                border: "1px solid",
                borderColor: "grey.300",
              }}
            >
              <Skeleton
                variant="rectangular"
                sx={{
                  height: "180px",
                  borderRadius: "4px 4px 0 0",
                  flexShrink: 0,
                }}
              />
              <CardContent
                sx={{
                  flexGrow: 1,
                  p: 2,
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <Skeleton
                  variant="rectangular"
                  width={80}
                  height={24}
                  sx={{ mb: 1 }}
                />
                <Skeleton
                  variant="text"
                  sx={{ fontSize: "0.95rem", mb: 1, height: "1.2rem" }}
                />
                <Skeleton variant="text" sx={{ fontSize: "0.8rem", mb: 1 }} />
                <Skeleton
                  variant="text"
                  width="60%"
                  sx={{ fontSize: "0.8rem", mb: 2 }}
                />
                <Box display="flex" alignItems="center" gap={1} mb={2}>
                  <Skeleton variant="rectangular" width={80} height={16} />
                  <Skeleton variant="text" width={30} />
                </Box>
                <Box
                  sx={{
                    mt: "auto",
                    pt: 1,
                    borderTop: "1px solid",
                    borderColor: "divider",
                  }}
                >
                  <Skeleton
                    variant="text"
                    sx={{ fontSize: "1.1rem", fontWeight: "bold" }}
                  />
                </Box>
              </CardContent>
            </Card>
          ))}
        </SkeletonGridContainer>
      </Box>
    </Paper>
  );
}
