import { screen } from "@testing-library/react";
import { CategoryFilter } from "@/features/products/components/CategoryFilter/CategoryFilter";
import { render } from "@/__tests__/utils/test-utils";

describe("Componente CategoryFilter", () => {
  const mockCategories = ["electronics", "clothing", "jewelery"];
  const mockOnCategoryChange = jest.fn();

  const defaultProps = {
    categories: mockCategories,
    selectedCategory: "",
    onCategoryChange: mockOnCategoryChange,
    loading: false,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renderiza seletor de categoria", () => {
    render(<CategoryFilter {...defaultProps} />);

    expect(screen.getByLabelText("Categoria")).toBeInTheDocument();
  });

  it("possui estrutura de acessibilidade adequada", () => {
    render(<CategoryFilter {...defaultProps} />);

    const select = screen.getByRole("combobox");
    expect(select).toBeInTheDocument();
    expect(select).toHaveAttribute("aria-labelledby");
  });

  it("exibe categoria selecionada", () => {
    render(<CategoryFilter {...defaultProps} selectedCategory="electronics" />);

    expect(screen.getByDisplayValue("electronics")).toBeInTheDocument();
  });
});
