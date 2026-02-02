import { screen, fireEvent } from "@testing-library/react";
import { Pagination } from "@/features/products/components/Pagination/Pagination";
import { render } from "@/__tests__/utils/test-utils";

describe("Componente Pagination", () => {
  const mockOnPageChange = jest.fn();

  const defaultProps = {
    currentPage: 1,
    totalItems: 50,
    itemsPerPage: 10,
    onPageChange: mockOnPageChange,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renderiza informações de paginação corretamente", () => {
    render(<Pagination {...defaultProps} />);

    expect(
      screen.getByText(/Mostrando 1-10 de 50 produtos/),
    ).toBeInTheDocument();
  });

  it("chama onPageChange quando próxima página é clicada", () => {
    render(<Pagination {...defaultProps} />);

    const nextButton = screen.getByLabelText("Próxima página");
    fireEvent.click(nextButton);

    expect(mockOnPageChange).toHaveBeenCalledWith(2);
  });

  it("chama onPageChange quando página anterior é clicada", () => {
    render(<Pagination {...defaultProps} currentPage={3} />);

    const prevButton = screen.getByLabelText("Página anterior");
    fireEvent.click(prevButton);

    expect(mockOnPageChange).toHaveBeenCalledWith(2);
  });

  it("desabilita botão anterior na primeira página", () => {
    render(<Pagination {...defaultProps} currentPage={1} />);

    const prevButton = screen.getByLabelText("Página anterior");
    expect(prevButton).toBeDisabled();
  });

  it("desabilita botão próximo na última página", () => {
    render(<Pagination {...defaultProps} currentPage={5} />);

    const nextButton = screen.getByLabelText("Próxima página");
    expect(nextButton).toBeDisabled();
  });

  it("não renderiza quando há apenas uma página", () => {
    render(<Pagination {...defaultProps} totalItems={5} />);

    expect(screen.queryByRole("navigation")).not.toBeInTheDocument();
  });

  it("possui estrutura de acessibilidade adequada", () => {
    render(<Pagination {...defaultProps} />);

    const navigation = screen.getByRole("navigation");
    expect(navigation).toHaveAttribute(
      "aria-label",
      "Navegação de páginas dos produtos",
    );
  });
});
