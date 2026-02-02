import { memo, useState } from "react";
import { CardContent, Typography, Box, Rating, Chip } from "@mui/material";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Product } from "../../types/api";
import {
  StyledCard,
  ImageContainer,
  InfoRow,
  ViewMoreButton,
} from "./ProductCard.styles";

interface ProductCardProps {
  product: Product;
}

export const ProductCard = memo(function ProductCard({
  product,
}: ProductCardProps) {
  const [isNavigating, setIsNavigating] = useState(false);
  const router = useRouter();
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(price);
  };

  const formatCategory = (category: string) => {
    return category.charAt(0).toUpperCase() + category.slice(1);
  };

  const handleCardClick = () => {
    setIsNavigating(true);
    if (typeof window !== "undefined" && window.startNavigationLoading) {
      window.startNavigationLoading();
    }
    router.push(`/sorvetes/${product.id}`);
  };

  const handleViewMore = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsNavigating(true);
    if (typeof window !== "undefined" && window.startNavigationLoading) {
      window.startNavigationLoading();
    }
    router.push(`/sorvetes/${product.id}`);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleCardClick();
    }
  };

  return (
    <StyledCard
      role="article"
      aria-labelledby={`product-title-${product.id}`}
      aria-describedby={`product-description-${product.id}`}
      data-testid={`product-card-${product.id}`}
      onClick={handleCardClick}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      sx={{
        opacity: isNavigating ? 0.7 : 1,
        pointerEvents: isNavigating ? "none" : "auto",
        transition: "opacity 0.2s ease",
      }}
    >
      <ImageContainer data-testid={`product-image-${product.id}`}>
        <Image
          src={product.image}
          alt={product.title}
          fill
          sizes="(max-width: 600px) 280px, (max-width: 900px) 250px, (max-width: 1200px) 220px, 250px"
          style={{
            objectFit: "contain",
            padding: "12px",
          }}
          priority={false}
          loading="lazy"
        />
      </ImageContainer>

      <CardContent
        sx={{ flexGrow: 1, p: 2, display: "flex", flexDirection: "column" }}
      >
        <Box mb={1}>
          <Chip
            label={formatCategory(product.category)}
            size="small"
            data-testid={`product-category-${product.id}`}
            sx={{
              backgroundColor: "primary.main",
              color: "white",
              fontSize: "0.75rem",
              height: 24,
            }}
          />
        </Box>

        <Typography
          id={`product-title-${product.id}`}
          variant="h6"
          component="h3"
          data-testid={`product-title-${product.id}`}
          sx={{
            fontSize: "0.95rem",
            fontWeight: 600,
            color: "text.primary",
            mb: 1,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {product.title}
        </Typography>

        <Typography
          id={`product-description-${product.id}`}
          variant="body2"
          color="text.secondary"
          data-testid={`product-description-${product.id}`}
          sx={{
            mb: 2,
            fontSize: "0.8rem",
            lineHeight: 1.4,
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {product.description}
        </Typography>

        <InfoRow
          sx={{
            mt: "auto",
            pt: 1,
            borderTop: "1px solid",
            borderColor: "divider",
          }}
        >
          <Typography
            variant="h6"
            component="span"
            data-testid={`product-price-${product.id}`}
            sx={{
              fontWeight: 700,
              color: "primary.main",
              fontSize: "1.1rem",
            }}
          >
            {formatPrice(product.price)}
          </Typography>

          <Box display="flex" alignItems="center" gap={0.5}>
            <Rating
              value={product.rating.rate}
              precision={0.1}
              readOnly
              size="small"
              data-testid={`product-rating-${product.id}`}
              aria-label={`Avaliação: ${product.rating.rate} de 5 estrelas`}
            />
            <Typography
              variant="caption"
              color="text.secondary"
              fontSize="0.7rem"
              data-testid={`product-rating-count-${product.id}`}
            >
              ({product.rating.count})
            </Typography>
          </Box>
        </InfoRow>

        <ViewMoreButton
          variant="outlined"
          fullWidth
          onClick={handleViewMore}
          disabled={isNavigating}
          data-testid={`product-view-more-${product.id}`}
          aria-label={`Ver mais detalhes do produto ${product.title}`}
        >
          {isNavigating ? "Carregando..." : "Ver mais"}
        </ViewMoreButton>
      </CardContent>
    </StyledCard>
  );
});
