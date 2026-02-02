import { screen } from "@testing-library/react";
import { ProductGrid } from "@/features/products/components/ProductGrid/ProductGrid";
import { render } from "@/__tests__/utils/test-utils";
import { mockProducts } from "@/__tests__/utils/mock-data";

describe("Componente ProductGrid", () => {
  const defaultProps = {
    products: mockProducts,
    selectedCategory: "",
    currentPage: 1,
    onPageChange: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renderiza produtos corretamente", () => {
    render(<ProductGrid {...defaultProps} />);

    expect(screen.getByText("Test Product")).toBeInTheDocument();
    expect(screen.getByText("Another Test Product")).toBeInTheDocument();
  });

  it("mostra estado vazio quando não há produtos", () => {
    render(<ProductGrid {...defaultProps} products={[]} />);

    expect(screen.getByText("Nenhum produto encontrado")).toBeInTheDocument();
    expect(
      screen.getByText("Tente ajustar os filtros ou volte mais tarde"),
    ).toBeInTheDocument();
  });

  it("mostra estado vazio específico da categoria", () => {
    render(
      <ProductGrid
        {...defaultProps}
        products={[]}
        selectedCategory="electronics"
      />,
    );

    expect(screen.getByText("Nenhum produto encontrado")).toBeInTheDocument();
    expect(
      screen.getByText('Não há produtos na categoria "electronics"'),
    ).toBeInTheDocument();
  });

  it("possui atributos de acessibilidade adequados", () => {
    render(<ProductGrid {...defaultProps} />);

    const section = screen.getByRole("region");
    expect(section).toHaveAttribute("aria-label", "Lista de produtos");
  });

  it("inclui categoria no aria-label quando categoria está selecionada", () => {
    render(<ProductGrid {...defaultProps} selectedCategory="electronics" />);

    const section = screen.getByRole("region");
    expect(section).toHaveAttribute(
      "aria-label",
      "Lista de produtos da categoria electronics",
    );
  });

  it("exibe produtos em layout de grid", () => {
    render(<ProductGrid {...defaultProps} />);

    const productCards = screen.getAllByRole("article");
    expect(productCards).toHaveLength(2);
  });
});
