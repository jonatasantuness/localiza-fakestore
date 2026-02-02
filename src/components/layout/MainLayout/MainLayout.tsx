"use client";

import { Header } from "../Header";
import { Footer } from "../Footer";
import { ErrorBoundary } from "../../error/ErrorBoundary";
import { NavigationLoader } from "../../ui/NavigationLoader";
import { CartDrawer } from "../../../features/cart/components/CartDrawer";
import { LayoutContainer, MainContent } from "./MainLayout.styles";

interface MainLayoutProps {
  children: React.ReactNode;
  showBackButton?: boolean;
  backButtonText?: string;
  onBackClick?: () => void;
}

export type { MainLayoutProps };

export function MainLayout({
  children,
  showBackButton,
  backButtonText,
  onBackClick,
}: MainLayoutProps) {
  return (
    <LayoutContainer data-testid="main-layout" role="main">
      <NavigationLoader />
      <CartDrawer />
      <Header
        showBackButton={showBackButton}
        backButtonText={backButtonText}
        onBackClick={onBackClick}
      />

      <ErrorBoundary>
        <MainContent data-testid="main-content">{children}</MainContent>
      </ErrorBoundary>

      <Footer />
    </LayoutContainer>
  );
}
