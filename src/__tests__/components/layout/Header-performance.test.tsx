import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Header } from "../../../components/layout/Header";
import { renderWithRedux } from "../../utils/redux-test-utils";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";

// Mocks
jest.mock("next/navigation", () => ({
  useRouter: jest.fn(),
}));

jest.mock("@tanstack/react-query", () => ({
  useQueryClient: jest.fn(),
}));

jest.mock("@mui/material", () => ({
  ...jest.requireActual("@mui/material"),
  useMediaQuery: () => false, // Desktop por padrão
  useTheme: () => ({
    breakpoints: {
      down: () => false,
    },
  }),
}));

const mockUseRouter = useRouter as jest.MockedFunction<typeof useRouter>;
const mockUseQueryClient = useQueryClient as jest.MockedFunction<
  typeof useQueryClient
>;
const mockPush = jest.fn();
const mockPrefetch = jest.fn();
const mockPrefetchQuery = jest.fn();

describe("Header - Funcionalidades de Performance", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockUseRouter.mockReturnValue({
      push: mockPush,
      prefetch: mockPrefetch,
      back: jest.fn(),
      forward: jest.fn(),
      refresh: jest.fn(),
      replace: jest.fn(),
    });

    mockUseQueryClient.mockReturnValue({
      prefetchQuery: mockPrefetchQuery,
    } as unknown as ReturnType<typeof useQueryClient>);

    // Mock window.startNavigationLoading
    (
      window as Window & { startNavigationLoading?: () => void }
    ).startNavigationLoading = jest.fn();
  });

  afterEach(() => {
    delete (window as Window & { startNavigationLoading?: () => void })
      .startNavigationLoading;
  });

  it("deve fazer prefetch ao passar mouse sobre link de produtos", async () => {
    const user = userEvent.setup();
    renderWithRedux(<Header />, {
      preloadedState: { cart: { items: [], isOpen: false, total: 0 } },
    });

    const sorvetesLink = screen.getByTestId("menu-sorvetes");

    await user.hover(sorvetesLink);

    expect(mockPrefetchQuery).toHaveBeenCalledWith({
      queryKey: ["products"],
      queryFn: expect.any(Function),
      staleTime: 5 * 60 * 1000,
    });
    expect(mockPrefetch).toHaveBeenCalledWith("/sorvetes");
  });

  it("deve chamar startNavigationLoading ao clicar em link", async () => {
    const user = userEvent.setup();
    renderWithRedux(<Header />, {
      preloadedState: { cart: { items: [], isOpen: false, total: 0 } },
    });

    const contatoLink = screen.getByTestId("menu-contato");

    await user.click(contatoLink);

    expect(window.startNavigationLoading).toHaveBeenCalled();
  });

  it("deve funcionar sem window.startNavigationLoading", async () => {
    delete (window as Window & { startNavigationLoading?: () => void })
      .startNavigationLoading;

    const user = userEvent.setup();
    renderWithRedux(<Header />, {
      preloadedState: { cart: { items: [], isOpen: false, total: 0 } },
    });

    const contatoLink = screen.getByTestId("menu-contato");

    // Não deve gerar erro
    await user.click(contatoLink);

    expect(true).toBe(true); // Teste passou sem erro
  });

  it("deve renderizar todos os links do menu", () => {
    renderWithRedux(<Header />, {
      preloadedState: { cart: { items: [], isOpen: false, total: 0 } },
    });

    expect(screen.getByTestId("menu-o-início")).toBeInTheDocument();
    expect(screen.getByTestId("menu-sorvetes")).toBeInTheDocument();
    expect(screen.getByTestId("menu-quem-somos")).toBeInTheDocument();
    expect(screen.getByTestId("menu-contato")).toBeInTheDocument();
  });
});
