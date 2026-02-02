import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CartItem } from "@/features/cart/components/CartItem";
import {
  renderWithRedux,
  mockCartItem,
  mockCartState,
} from "../../../../utils/redux-test-utils";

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

describe("CartItem", () => {
  it("deve renderizar informações do produto", () => {
    renderWithRedux(<CartItem item={mockCartItem} />, {
      preloadedState: mockCartState,
    });

    expect(screen.getByTestId("cart-item-1")).toBeInTheDocument();
    expect(screen.getByTestId("cart-item-title-1")).toHaveTextContent(
      "Produto Teste",
    );
    expect(screen.getByText("Quantidade: 2")).toBeInTheDocument();
    expect(screen.getByTestId("cart-item-price-1")).toHaveTextContent(
      "R$ 199,98",
    );
  });

  it("deve exibir imagem do produto", () => {
    renderWithRedux(<CartItem item={mockCartItem} />, {
      preloadedState: mockCartState,
    });

    const image = screen.getByAltText("Produto Teste");
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute("src", "/test-image.jpg");
  });

  it("deve remover produto ao clicar no botão de remoção", async () => {
    const user = userEvent.setup();
    const { store } = renderWithRedux(<CartItem item={mockCartItem} />, {
      preloadedState: mockCartState,
    });

    const removeButton = screen.getByTestId("remove-item-1");
    await user.click(removeButton);

    const state = store.getState();
    expect(state.cart.items).toHaveLength(0);
    expect(state.cart.total).toBe(0);
  });

  it("deve ter aria-label correto no botão de remoção", () => {
    renderWithRedux(<CartItem item={mockCartItem} />, {
      preloadedState: mockCartState,
    });

    const removeButton = screen.getByTestId("remove-item-1");
    expect(removeButton).toHaveAttribute(
      "aria-label",
      "Remover Produto Teste do carrinho",
    );
  });

  it("deve formatar preço corretamente", () => {
    const itemWithDifferentPrice = {
      ...mockCartItem,
      price: 1234.56,
      quantity: 1,
    };

    renderWithRedux(<CartItem item={itemWithDifferentPrice} />, {
      preloadedState: mockCartState,
    });

    expect(screen.getByTestId("cart-item-price-1")).toHaveTextContent(
      "R$ 1.234,56",
    );
  });

  it("deve calcular total corretamente para diferentes quantidades", () => {
    const itemWithQuantity = {
      ...mockCartItem,
      price: 50.0,
      quantity: 3,
    };

    renderWithRedux(<CartItem item={itemWithQuantity} />, {
      preloadedState: mockCartState,
    });

    expect(screen.getByText("Quantidade: 3")).toBeInTheDocument();
    expect(screen.getByTestId("cart-item-price-1")).toHaveTextContent(
      "R$ 150,00",
    );
  });

  it("deve truncar título longo corretamente", () => {
    const itemWithLongTitle = {
      ...mockCartItem,
      title:
        "Este é um título muito longo que deve ser truncado com ellipsis quando não couber na linha",
    };

    renderWithRedux(<CartItem item={itemWithLongTitle} />, {
      preloadedState: mockCartState,
    });

    const titleElement = screen.getByTestId("cart-item-title-1");
    expect(titleElement).toHaveStyle({
      overflow: "hidden",
      textOverflow: "ellipsis",
      whiteSpace: "nowrap",
    });
  });
});
