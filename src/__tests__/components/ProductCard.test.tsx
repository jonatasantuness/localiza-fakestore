import { screen } from "@testing-library/react";
import { ProductCard } from "@/features/products/components/ProductCard/ProductCard";
import { render } from "@/__tests__/utils/test-utils";
import { mockProduct } from "@/__tests__/utils/mock-data";

describe("Componente ProductCard", () => {
  it("renderiza informações do produto corretamente", () => {
    render(<ProductCard product={mockProduct} />);

    expect(screen.getByText("Test Product")).toBeInTheDocument();
    expect(
      screen.getByText("This is a test product description"),
    ).toBeInTheDocument();
    expect(screen.getByText("R$ 29,99")).toBeInTheDocument();
    expect(screen.getByText("Electronics")).toBeInTheDocument();
    expect(screen.getByText("(120)")).toBeInTheDocument();
  });

  it("possui atributos de acessibilidade adequados", () => {
    render(<ProductCard product={mockProduct} />);

    const card = screen.getByTestId("product-card-1");
    expect(card).toHaveAttribute("role", "article");
    expect(card).toHaveAttribute("tabIndex", "0");

    const rating = screen.getByTestId("product-rating-1");
    expect(rating).toHaveAttribute(
      "aria-label",
      "Avaliação: 4.5 de 5 estrelas",
    );
  });

  it("exibe preço formatado corretamente", () => {
    render(<ProductCard product={mockProduct} />);

    const price = screen.getByTestId("product-price-1");
    expect(price).toHaveTextContent("R$ 29,99");
  });

  it("exibe chip de categoria", () => {
    render(<ProductCard product={mockProduct} />);

    const category = screen.getByTestId("product-category-1");
    expect(category).toHaveTextContent("Electronics");
  });

  it("exibe avaliação e contagem", () => {
    render(<ProductCard product={mockProduct} />);

    const rating = screen.getByTestId("product-rating-1");
    expect(rating).toBeInTheDocument();

    const ratingCount = screen.getByTestId("product-rating-count-1");
    expect(ratingCount).toHaveTextContent("(120)");
  });
});
