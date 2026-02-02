import { memo } from "react";
import { Container, Box, Typography } from "@mui/material";
import Image from "next/image";
import { Product } from "../../types/api";
import { mockSpecifications } from "../../data/mockData";
import { AddToCartButton } from "../../../cart/components/AddToCartButton";
import {
  HeroBanner,
  ContentContainer,
  ProductTitle,
  SectionTitle,
  SpecsGrid,
  SpecCard,
  SpecTitle,
  SpecValue,
  StoryText,
} from "./ProductDetails.styles";

interface ProductDetailsProps {
  product: Product;
}

export const ProductDetails = memo(function ProductDetails({
  product,
}: ProductDetailsProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(price);
  };
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Hero Banner com Imagem */}
      <HeroBanner data-testid="product-hero-banner">
        <Image
          src={product.image}
          alt={product.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
          style={{
            objectFit: "contain",
            padding: "40px",
          }}
          priority
        />
      </HeroBanner>

      {/* Container Principal */}
      <ContentContainer elevation={1} data-testid="product-content">
        {/* Título e Preço */}
        <ProductTitle variant="h1" data-testid="product-title">
          {product.title}
        </ProductTitle>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            mb: 4,
            flexWrap: "wrap",
            gap: 2,
          }}
        >
          <Typography
            variant="h4"
            color="primary.main"
            sx={{ fontWeight: 700 }}
            data-testid="product-price"
          >
            {formatPrice(product.price)}
          </Typography>

          <AddToCartButton product={product} size="large" />
        </Box>

        {/* Seção Informações */}
        <SectionTitle variant="h2" data-testid="specifications-title">
          Informações
        </SectionTitle>

        {/* Grid de Especificações */}
        <SpecsGrid data-testid="specifications-grid">
          {mockSpecifications.map((spec, index) => (
            <SpecCard
              key={spec.title}
              data-testid={`spec-card-${index}`}
              role="article"
              aria-labelledby={`spec-title-${index}`}
              aria-describedby={`spec-value-${index}`}
            >
              <SpecTitle
                id={`spec-title-${index}`}
                data-testid={`spec-title-${index}`}
              >
                {spec.title}
              </SpecTitle>
              <SpecValue
                id={`spec-value-${index}`}
                data-testid={`spec-value-${index}`}
              >
                {spec.value}
              </SpecValue>
            </SpecCard>
          ))}
        </SpecsGrid>

        {/* Seção História */}
        <SectionTitle variant="h2" data-testid="story-title">
          História
        </SectionTitle>

        <StoryText variant="body1" data-testid="product-story">
          {product.description}
        </StoryText>
      </ContentContainer>
    </Container>
  );
});
