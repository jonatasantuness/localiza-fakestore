import { Button } from "@mui/material";
import { ShoppingCartRounded } from "@mui/icons-material";
import { useAppDispatch } from "../../../../hooks/redux";
import { addToCart } from "../../../../store/slices/cartSlice";
import { Product } from "../../../products/types/api";

interface AddToCartButtonProps {
  product: Product;
  fullWidth?: boolean;
  size?: "small" | "medium" | "large";
}

export function AddToCartButton({
  product,
  fullWidth = false,
  size = "large",
}: AddToCartButtonProps) {
  const dispatch = useAppDispatch();

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
      }),
    );
  };

  return (
    <Button
      variant="contained"
      color="primary"
      size={size}
      fullWidth={fullWidth}
      startIcon={<ShoppingCartRounded />}
      onClick={handleAddToCart}
      data-testid="add-to-cart-button"
      aria-label={`Adicionar ${product.title} ao carrinho`}
      sx={{
        py: 1.5,
        fontWeight: 600,
        textTransform: "none",
        borderRadius: 2,
      }}
    >
      Adicionar ao Carrinho
    </Button>
  );
}
