import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ProductCard } from "../../../../features/products/components/ProductCard";
import { useRouter } from "next/navigation";

// Mock do Next.js router
jest.mock("next/navigation", () => ({
  useRouter: jest.fn(),
}));

const mockUseRouter = useRouter as jest.MockedFunction<typeof useRouter>;
const mockPush = jest.fn();

// Mock do Next.js Image
jest.mock("next/image", () => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const MockedImage = (props: any) => {
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    return <img {...props} alt={props.alt || ""} />;
  };
  MockedImage.displayName = "MockedImage";
  return {
    __esModule: true,
    default: MockedImage,
  };
});

const mockProduct = {
  id: 1,
  title: "Produto Teste",
  description: "Descrição do produto teste",
  price: 99.99,
  category: "electronics",
  image: "/test-image.jpg",
  rating: {
    rate: 4.5,
    count: 100,
  },
};

describe("ProductCard - Funcionalidades de Navegação", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockUseRouter.mockReturnValue({
      push: mockPush,
      prefetch: jest.fn(),
      back: jest.fn(),
      forward: jest.fn(),
      refresh: jest.fn(),
      replace: jest.fn(),
    } as unknown as ReturnType<typeof useRouter>);

    // Mock window.startNavigationLoading
    (
      window as Window & { startNavigationLoading?: () => void }
    ).startNavigationLoading = jest.fn();
  });

  afterEach(() => {
    delete (window as Window & { startNavigationLoading?: () => void })
      .startNavigationLoading;
  });

  it("deve chamar startNavigationLoading ao clicar no card", async () => {
    const user = userEvent.setup();
    render(<ProductCard product={mockProduct} />);

    const card = screen.getByTestId("product-card-1");
    await user.click(card);

    expect(window.startNavigationLoading).toHaveBeenCalled();
    expect(mockPush).toHaveBeenCalledWith("/sorvetes/1");
  });

  it('deve chamar startNavigationLoading ao clicar no botão "Ver mais"', async () => {
    const user = userEvent.setup();
    render(<ProductCard product={mockProduct} />);

    const button = screen.getByTestId("product-view-more-1");
    await user.click(button);

    expect(window.startNavigationLoading).toHaveBeenCalled();
    expect(mockPush).toHaveBeenCalledWith("/sorvetes/1");
  });

  it("deve mostrar estado de loading no botão", async () => {
    const user = userEvent.setup();
    render(<ProductCard product={mockProduct} />);

    const button = screen.getByTestId("product-view-more-1");

    await user.click(button);

    await waitFor(() => {
      expect(button).toHaveTextContent("Carregando...");
      expect(button).toBeDisabled();
    });
  });

  it("deve navegar com Enter no card", async () => {
    render(<ProductCard product={mockProduct} />);

    const card = screen.getByTestId("product-card-1");

    fireEvent.keyDown(card, { key: "Enter" });

    expect(window.startNavigationLoading).toHaveBeenCalled();
    expect(mockPush).toHaveBeenCalledWith("/sorvetes/1");
  });

  it("deve funcionar sem window.startNavigationLoading", async () => {
    delete (window as Window & { startNavigationLoading?: () => void })
      .startNavigationLoading;

    const user = userEvent.setup();
    render(<ProductCard product={mockProduct} />);

    const card = screen.getByTestId("product-card-1");
    await user.click(card);

    expect(mockPush).toHaveBeenCalledWith("/sorvetes/1");
  });
});
