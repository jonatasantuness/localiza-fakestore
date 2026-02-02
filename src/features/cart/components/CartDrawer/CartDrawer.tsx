import { Drawer, Box, Typography, IconButton, Button } from "@mui/material";
import { CloseRounded, ShoppingBagRounded } from "@mui/icons-material";
import { useAppSelector, useAppDispatch } from "../../../../hooks/redux";
import { closeCart, clearCart } from "../../../../store/slices/cartSlice";
import { CartItem } from "../CartItem";

export function CartDrawer() {
  const dispatch = useAppDispatch();
  const { items, isOpen, total } = useAppSelector((state) => state.cart);

  const handleClose = () => {
    dispatch(closeCart());
  };

  const handleCheckout = () => {
    alert(
      `Compra finalizada! Total: ${formatPrice(total)}\n\nObrigado pela preferência!`,
    );
    dispatch(clearCart());
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(price);
  };

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <Drawer
      anchor="right"
      open={isOpen}
      onClose={handleClose}
      data-testid="cart-drawer"
      PaperProps={{
        sx: {
          width: { xs: "100%", sm: 400 },
          maxWidth: "100vw",
        },
      }}
    >
      <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
        {/* Header */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            p: 2,
            borderBottom: "1px solid",
            borderColor: "divider",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <ShoppingBagRounded color="primary" />
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              Carrinho
            </Typography>
            {totalItems > 0 && (
              <Typography
                variant="caption"
                sx={{
                  bgcolor: "primary.main",
                  color: "primary.contrastText",
                  px: 1,
                  py: 0.25,
                  borderRadius: 1,
                  fontWeight: 600,
                }}
                data-testid="cart-total-items"
              >
                {totalItems}
              </Typography>
            )}
          </Box>

          <IconButton
            onClick={handleClose}
            data-testid="close-cart-button"
            aria-label="Fechar carrinho"
          >
            <CloseRounded />
          </IconButton>
        </Box>

        {/* Content */}
        <Box sx={{ flex: 1, overflow: "auto" }}>
          {items.length === 0 ? (
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                height: "100%",
                p: 3,
                textAlign: "center",
              }}
            >
              <ShoppingBagRounded
                sx={{ fontSize: 64, color: "grey.400", mb: 2 }}
              />
              <Typography variant="h6" color="text.secondary" gutterBottom>
                Carrinho vazio
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Adicione produtos para começar suas compras
              </Typography>
            </Box>
          ) : (
            <Box data-testid="cart-items-list">
              {items.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
            </Box>
          )}
        </Box>

        {/* Footer */}
        {items.length > 0 && (
          <Box
            sx={{
              borderTop: "1px solid",
              borderColor: "divider",
              p: 2,
            }}
          >
            <Box sx={{ mb: 2 }}>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mb: 1,
                }}
              >
                <Typography variant="body1" sx={{ fontWeight: 600 }}>
                  Total:
                </Typography>
                <Typography
                  variant="h6"
                  color="primary.main"
                  sx={{ fontWeight: 700 }}
                  data-testid="cart-total-price"
                >
                  {formatPrice(total)}
                </Typography>
              </Box>

              <Typography variant="caption" color="text.secondary">
                {totalItems} {totalItems === 1 ? "item" : "itens"}
              </Typography>
            </Box>

            <Button
              variant="contained"
              color="success"
              fullWidth
              size="large"
              onClick={handleCheckout}
              data-testid="checkout-button"
              sx={{
                py: 1.5,
                fontWeight: 600,
                textTransform: "none",
                borderRadius: 2,
              }}
            >
              Finalizar Compra
            </Button>
          </Box>
        )}
      </Box>
    </Drawer>
  );
}
