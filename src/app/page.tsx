"use client";

import { Container, Typography, Box } from "@mui/material";
import { MainLayout } from "@/components/layout";
import { BannerCarousel } from "@/components/ui/BannerCarousel";
import { CategoriesGrid } from "@/components/ui/CategoriesGrid";

export default function Home() {
  return (
    <MainLayout>
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <BannerCarousel />

        <Box sx={{ textAlign: "center", pt: 6, pb: 3 }}>
          <Typography variant="h4" component="h1" gutterBottom>
            Bem-vindo à Localiza Store
          </Typography>
          <Typography variant="h6" color="text.secondary">
            Os melhores produtos para você!
          </Typography>
        </Box>

        <Box sx={{ pb: 4 }}>
          <CategoriesGrid />
        </Box>
      </Container>
    </MainLayout>
  );
}
