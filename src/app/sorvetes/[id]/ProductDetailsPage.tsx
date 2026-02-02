"use client";

import { Container, Alert } from "@mui/material";
import { useRouter } from "next/navigation";
import { MainLayout } from "@/components/layout/MainLayout";
import { ProductDetails } from "@/features/products/components/ProductDetails";
import { useProduct } from "@/features/products/hooks/useProducts";

interface ProductDetailsPageProps {
  productId: string;
}

export default function ProductDetailsPage({
  productId,
}: ProductDetailsPageProps) {
  const router = useRouter();
  const { data: product, isLoading, error } = useProduct(Number(productId));

  const handleBackClick = () => {
    router.back();
  };

  if (error) {
    return (
      <MainLayout>
        <Container maxWidth="lg" sx={{ py: 4 }}>
          <Alert severity="error" role="alert">
            Erro ao carregar produto. Tente novamente mais tarde.
          </Alert>
        </Container>
      </MainLayout>
    );
  }

  if (isLoading) {
    return (
      <MainLayout>
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#f2f2f2",
            gap: "24px",
            zIndex: 1000,
          }}
          data-testid="product-details-loading"
          role="status"
          aria-live="polite"
          aria-label="Carregando detalhes do produto"
        >
          <div
            style={{
              width: "48px",
              height: "48px",
              border: "4px solid #e0e0e0",
              borderTop: "4px solid #ff9f3e",
              borderRadius: "50%",
              animation: "spin 1s linear infinite",
            }}
            data-testid="loading-spinner"
            aria-hidden="true"
          />
          <p
            style={{
              fontSize: "18px",
              fontWeight: "500",
              color: "#666",
              margin: 0,
              fontFamily:
                "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
              textAlign: "center",
            }}
            data-testid="loading-text"
          >
            Carregando produto...
          </p>
        </div>
        <style>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </MainLayout>
    );
  }

  if (!product) {
    return (
      <MainLayout>
        <Container maxWidth="lg" sx={{ py: 4 }}>
          <Alert severity="warning" role="alert">
            Produto não encontrado.
          </Alert>
        </Container>
      </MainLayout>
    );
  }

  return (
    <MainLayout
      showBackButton
      backButtonText="Voltar aos produtos"
      onBackClick={handleBackClick}
    >
      <ProductDetails product={product} />
    </MainLayout>
  );
}
