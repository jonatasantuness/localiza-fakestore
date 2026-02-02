"use client";

import {
  Container,
  useMediaQuery,
  useTheme,
  Box,
  Button,
  Badge,
} from "@mui/material";
import {
  Menu as MenuIcon,
  ShoppingCart,
  Person,
  ArrowBack,
} from "@mui/icons-material";
import Link from "next/link";
import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useAppSelector, useAppDispatch } from "../../../hooks/redux";
import { toggleCart } from "../../../store/slices/cartSlice";
import { api } from "@/features/products/services/api";
import {
  StyledAppBar,
  MenuBox,
  IconButtonStyled,
  MobileIconButton,
  DesktopIconButton,
  StyledDrawer,
  DrawerContent,
  DrawerMenuItem,
  DrawerLoginItem,
  MobileToolbar,
} from "./Header.styles";

interface HeaderProps {
  showBackButton?: boolean;
  backButtonText?: string;
  onBackClick?: () => void;
}

export type { HeaderProps };

const menuItems = [
  { label: "O início", href: "/" },
  { label: "Sorvetes", href: "/sorvetes" },
  { label: "Quem somos", href: "/quem-somos" },
  { label: "Contato", href: "/contato" },
];

export function Header({
  showBackButton,
  backButtonText,
  onBackClick,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const queryClient = useQueryClient();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const cartItemsCount = useAppSelector((state) =>
    state.cart.items.reduce((sum, item) => sum + item.quantity, 0),
  );

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  // Prefetch estratégico para todos os links
  const handleLinkHover = (href: string) => {
    queryClient.prefetchQuery({
      queryKey: ["page-prefetch", href],
      queryFn: () => Promise.resolve(null),
      staleTime: 5 * 60 * 1000,
    });
    router.prefetch(href);
  };

  // Navegação com loading para links do menu
  const handleLinkClick = () => {
    if (typeof window !== "undefined" && window.startNavigationLoading) {
      window.startNavigationLoading();
    }
  };

  // Abrir carrinho
  const handleCartClick = () => {
    dispatch(toggleCart());
  };

  // Prefetch produtos ao fazer hover no link
  const handleProductsHover = () => {
    queryClient.prefetchQuery({
      queryKey: ["products"],
      queryFn: api.products.getAll,
      staleTime: 5 * 60 * 1000,
    });
    router.prefetch("/sorvetes");
  };

  const drawer = (
    <DrawerContent data-testid="mobile-menu">
      {menuItems.map((item) => (
        <DrawerMenuItem key={item.label}>
          <Box
            component={Link}
            href={item.href}
            data-testid={`mobile-menu-${item.label.toLowerCase().replace(" ", "-")}`}
            role="menuitem"
            aria-label={`Navegar para ${item.label}`}
            onClick={handleLinkClick}
            sx={{
              color: "common.white",
              fontSize: "body1.fontSize",
              fontWeight: 500,
              textDecoration: "none",
              display: "block",
            }}
          >
            {item.label}
          </Box>
        </DrawerMenuItem>
      ))}
      <DrawerLoginItem data-testid="mobile-login-button" role="menuitem">
        <Person />
        <Box
          sx={{
            color: "common.white",
            fontSize: "body1.fontSize",
            fontWeight: 500,
          }}
        >
          Login
        </Box>
      </DrawerLoginItem>
    </DrawerContent>
  );

  return (
    <>
      <StyledAppBar position="sticky" data-testid="header" role="banner">
        <Container maxWidth="lg">
          {isMobile ? (
            <MobileToolbar id="teste" paddingLeft={0} paddingRight={0}>
              {/* Logo / Back Button Mobile */}
              {showBackButton ? (
                <Button
                  startIcon={<ArrowBack />}
                  onClick={onBackClick}
                  data-testid="back-button"
                  aria-label={`Voltar para ${backButtonText}`}
                  sx={{
                    color: "text.secondary",
                    fontWeight: 400,
                    textTransform: "none",
                    "&:hover": {
                      color: "primary.main",
                      backgroundColor: "transparent",
                    },
                  }}
                >
                  {backButtonText}
                </Button>
              ) : (
                <Box
                  component={Link}
                  href="/"
                  data-testid="logo"
                  aria-label="Ir para página inicial"
                  sx={{
                    fontSize: "1.5rem",
                    fontWeight: 700,
                    color: "primary.main",
                    textDecoration: "none",
                    cursor: "pointer",
                  }}
                >
                  Localiza Store
                </Box>
              )}

              {/* Mobile Icons */}
              <Box sx={{ display: "flex", gap: 1 }}>
                <IconButtonStyled
                  onClick={handleCartClick}
                  data-testid="cart-button"
                  aria-label="Ver carrinho de compras"
                >
                  <Badge badgeContent={cartItemsCount} color="primary">
                    <ShoppingCart />
                  </Badge>
                </IconButtonStyled>
                <MobileIconButton
                  aria-label="Abrir menu de navegação"
                  edge="start"
                  onClick={handleDrawerToggle}
                  data-testid="mobile-menu-button"
                >
                  <MenuIcon />
                </MobileIconButton>
              </Box>
            </MobileToolbar>
          ) : (
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                py: 1,
              }}
            >
              {/* Desktop Logo */}
              <Box
                component={Link}
                href="/"
                data-testid="logo"
                aria-label="Ir para página inicial"
                sx={{
                  fontSize: "1.5rem",
                  fontWeight: 700,
                  color: "primary.main",
                  textDecoration: "none",
                  cursor: "pointer",
                }}
              >
                Localiza Store
              </Box>

              {/* Desktop Menu */}
              <MenuBox role="navigation" aria-label="Menu principal">
                {menuItems.map((item) => (
                  <Button
                    key={item.label}
                    component={Link}
                    href={item.href}
                    data-testid={`menu-${item.label.toLowerCase().replace(" ", "-")}`}
                    aria-label={`Navegar para ${item.label}`}
                    onMouseEnter={
                      item.href === "/sorvetes"
                        ? handleProductsHover
                        : () => handleLinkHover(item.href)
                    }
                    onClick={handleLinkClick}
                    sx={{
                      color: "text.secondary",
                      fontWeight: 400,
                      textTransform: "none",
                      "&:hover": {
                        color: "primary.main",
                        backgroundColor: "transparent",
                      },
                    }}
                  >
                    {item.label}
                  </Button>
                ))}
              </MenuBox>

              {/* Desktop Icons */}
              <Box sx={{ display: "flex", gap: 1 }}>
                <DesktopIconButton
                  data-testid="login-button"
                  aria-label="Fazer login"
                >
                  <Person />
                </DesktopIconButton>
                <IconButtonStyled
                  onClick={handleCartClick}
                  data-testid="cart-button"
                  aria-label="Ver carrinho de compras"
                >
                  <Badge badgeContent={cartItemsCount} color="primary">
                    <ShoppingCart />
                  </Badge>
                </IconButtonStyled>
              </Box>
            </Box>
          )}
        </Container>
      </StyledAppBar>

      {/* Mobile Drawer */}
      <StyledDrawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        data-testid="mobile-drawer"
        role="navigation"
        aria-label="Menu de navegação mobile"
      >
        {drawer}
      </StyledDrawer>
    </>
  );
}
