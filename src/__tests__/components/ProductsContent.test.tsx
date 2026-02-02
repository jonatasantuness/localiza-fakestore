import { screen } from "@testing-library/react";
import { ProductsContent } from "@/features/products/components/ProductsContent";
import { render } from "@/__tests__/utils/test-utils";
import { mockProducts } from "@/__tests__/utils/mock-data";

describe("Componente ProductsContent", () => {
  const defaultProps = {
    categories: ["electronics", "clothing"],
    selectedCategory: "",
    onCategoryChange: jest.fn(),
    categoriesLoading: false,
    products: mockProducts,
    currentPage: 1,
    onPageChange: jest.fn(),
    productsLoading: false,
    productsError: null,
  };

  it("renderiza filtro de categoria", () => {
    render(<ProductsContent {...defaultProps} />);

    expect(screen.getByLabelText("Categoria")).toBeInTheDocument();
  });

  it("renderiza grid de produtos", () => {
    render(<ProductsContent {...defaultProps} />);

    // Verifica se o componente ProductGrid foi renderizado procurando por elementos específicos
    expect(
      screen.getByRole("region", { name: "Lista de produtos" }),
    ).toBeInTheDocument();
  });

  it("exibe skeleton quando está carregando", () => {
    render(<ProductsContent {...defaultProps} productsLoading={true} />);

    expect(screen.queryByTestId("product-grid")).not.toBeInTheDocument();
  });

  it("exibe erro quando há falha no carregamento", () => {
    const error = new Error("Erro de teste");
    render(<ProductsContent {...defaultProps} productsError={error} />);

    expect(
      screen.getByText(
        "Erro ao carregar produtos. Tente novamente mais tarde.",
      ),
    ).toBeInTheDocument();
  });
});
