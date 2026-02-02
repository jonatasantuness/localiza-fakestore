import { Box, Typography, IconButton, Avatar } from "@mui/material";
import { DeleteRounded } from "@mui/icons-material";
import Image from "next/image";
import { useAppDispatch } from "../../../../hooks/redux";
import {
  removeFromCart,
  CartItem as CartItemType,
} from "../../../../store/slices/cartSlice";

interface CartItemProps {
  item: CartItemType;
}

export function CartItem({ item }: CartItemProps) {
  const dispatch = useAppDispatch();

  const handleRemove = () => {
    dispatch(removeFromCart(item.id));
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(price);
  };

  const totalPrice = item.price * item.quantity;

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 2,
        p: 2,
        borderBottom: "1px solid",
        borderColor: "divider",
      }}
      data-testid={`cart-item-${item.id}`}
    >
      {/* Imagem do produto */}
      <Avatar
        sx={{
          width: 60,
          height: 60,
          bgcolor: "grey.100",
          "& img": { objectFit: "contain", p: 1 },
        }}
      >
        <Image
          src={item.image}
          alt={item.title}
          width={50}
          height={50}
          style={{ objectFit: "contain" }}
        />
      </Avatar>

      {/* Informações do produto */}
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Typography
          variant="body2"
          sx={{
            fontWeight: 600,
            mb: 0.5,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
          data-testid={`cart-item-title-${item.id}`}
        >
          {item.title}
        </Typography>

        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Typography variant="caption" color="text.secondary">
            Quantidade: {item.quantity}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            •
          </Typography>
          <Typography
            variant="body2"
            color="primary.main"
            sx={{ fontWeight: 600 }}
            data-testid={`cart-item-price-${item.id}`}
          >
            {formatPrice(totalPrice)}
          </Typography>
        </Box>
      </Box>

      {/* Botão remover */}
      <IconButton
        size="small"
        onClick={handleRemove}
        data-testid={`remove-item-${item.id}`}
        aria-label={`Remover ${item.title} do carrinho`}
        sx={{
          color: "error.main",
          "&:hover": {
            bgcolor: "error.light",
            color: "error.contrastText",
          },
        }}
      >
        <DeleteRounded fontSize="small" />
      </IconButton>
    </Box>
  );
}
