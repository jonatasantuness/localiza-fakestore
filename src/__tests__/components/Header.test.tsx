import { screen, fireEvent } from "@testing-library/react";
import { Header } from "@/components/layout/Header/Header";
import { render } from "@/__tests__/utils/test-utils";
import { useMediaQuery } from "@mui/material";

// Mock useMediaQuery
jest.mock("@mui/material", () => ({
  ...jest.requireActual("@mui/material"),
  useMediaQuery: jest.fn(),
}));

const mockUseMediaQuery = useMediaQuery as jest.MockedFunction<
  typeof useMediaQuery
>;

describe("Componente Header", () => {
  beforeEach(() => {
    mockUseMediaQuery.mockReturnValue(false); // Desktop por padrão
  });

  it("renderiza logo e menu de navegação no desktop", () => {
    render(<Header />);

    expect(screen.getByTestId("logo")).toBeInTheDocument();
    expect(screen.getByTestId("menu-o-início")).toBeInTheDocument();
    expect(screen.getByTestId("menu-sorvetes")).toBeInTheDocument();
    expect(screen.getByTestId("menu-quem-somos")).toBeInTheDocument();
    expect(screen.getByTestId("menu-contato")).toBeInTheDocument();
  });

  it("renderiza botão do menu mobile no celular", () => {
    mockUseMediaQuery.mockReturnValue(true); // Mobile
    render(<Header />);

    expect(screen.getByTestId("mobile-menu-button")).toBeInTheDocument();
    expect(screen.queryByTestId("menu-o-início")).not.toBeInTheDocument();
  });

  it("abre drawer mobile quando botão do menu é clicado", () => {
    mockUseMediaQuery.mockReturnValue(true); // Mobile
    render(<Header />);

    const menuButton = screen.getByTestId("mobile-menu-button");
    fireEvent.click(menuButton);

    expect(screen.getByTestId("mobile-menu")).toBeInTheDocument();
  });

  it("renderiza botão de voltar quando showBackButton é true", () => {
    mockUseMediaQuery.mockReturnValue(true); // Mobile
    render(<Header showBackButton backButtonText="Produtos" />);

    expect(screen.getByTestId("back-button")).toBeInTheDocument();
    expect(screen.getByText("Produtos")).toBeInTheDocument();
  });

  it("chama onBackClick quando botão de voltar é clicado", () => {
    const mockOnBackClick = jest.fn();
    mockUseMediaQuery.mockReturnValue(true); // Mobile
    render(
      <Header
        showBackButton
        backButtonText="Produtos"
        onBackClick={mockOnBackClick}
      />,
    );

    const backButton = screen.getByTestId("back-button");
    fireEvent.click(backButton);

    expect(mockOnBackClick).toHaveBeenCalledTimes(1);
  });

  it("possui atributos de acessibilidade adequados", () => {
    render(<Header />);

    const header = screen.getByTestId("header");
    expect(header).toHaveAttribute("role", "banner");

    const cartButton = screen.getByTestId("cart-button");
    expect(cartButton).toHaveAttribute("aria-label", "Ver carrinho de compras");
  });
});
