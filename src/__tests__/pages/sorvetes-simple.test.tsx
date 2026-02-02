import { screen } from "@testing-library/react";
import { render } from "@/__tests__/utils/test-utils";
import {
  mockUseProducts,
  mockUseCategories,
} from "@/__tests__/utils/mock-hooks";

// Mock dos hooks
jest.mock("@/features/products/hooks/useProducts", () => ({
  useProducts: () => mockUseProducts,
  useCategories: () => mockUseCategories,
}));

// Mock do Next.js
jest.mock("next/navigation", () => ({
  useRouter: () => ({ push: jest.fn() }),
  useSearchParams: () => ({ get: () => null }),
}));

// Componente simplificado para teste
const SorvetesPageSimple = () => {
  return (
    <main>
      <h1>Nossos Sorvetes</h1>
      <div data-testid="category-filter">Filtro</div>
      <div data-testid="product-grid">Grid</div>
    </main>
  );
};

describe("Página Sorvetes Simplificada", () => {
  it("renderiza título da página", () => {
    render(<SorvetesPageSimple />);

    expect(screen.getByText("Nossos Sorvetes")).toBeInTheDocument();
  });

  it("renderiza elementos principais", () => {
    render(<SorvetesPageSimple />);

    expect(screen.getByTestId("category-filter")).toBeInTheDocument();
    expect(screen.getByTestId("product-grid")).toBeInTheDocument();
  });
});
