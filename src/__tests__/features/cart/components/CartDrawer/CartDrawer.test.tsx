import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CartDrawer } from "@/features/cart/components/CartDrawer";
import {
  renderWithRedux,
  mockCartState,
  emptyCartState,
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

// Mock do window.alert
const mockAlert = jest.fn();
Object.defineProperty(window, "alert", {
  writable: true,
  value: mockAlert,
});

describe("CartDrawer", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("quando carrinho está fechado", () => {
    it("drawer deve estar fechado", () => {
      renderWithRedux(<CartDrawer />, {
        preloadedState: emptyCartState,
      });

      // O drawer do Material-UI não renderiza no DOM quando fechado
      // Vamos verificar se o estado está correto
      const drawer = screen.queryByTestId("cart-drawer");
      expect(drawer).toBeNull();
    });
  });

  describe("quando carrinho está aberto e vazio", () => {
    const openEmptyState = {
      cart: {
        ...emptyCartState.cart,
        isOpen: true,
      },
    };

    it("deve mostrar estado vazio", () => {
      renderWithRedux(<CartDrawer />, {
        preloadedState: openEmptyState,
      });

      expect(screen.getByText("Carrinho vazio")).toBeInTheDocument();
      expect(
        screen.getByText("Adicione produtos para começar suas compras"),
      ).toBeInTheDocument();
    });

    it("não deve mostrar botão de finalizar compra", () => {
      renderWithRedux(<CartDrawer />, {
        preloadedState: openEmptyState,
      });

      expect(screen.queryByTestId("checkout-button")).not.toBeInTheDocument();
    });
  });

  describe("quando carrinho está aberto e com itens", () => {
    const openCartState = {
      cart: {
        ...mockCartState.cart,
        isOpen: true,
      },
    };

    it("deve mostrar título com quantidade de itens", () => {
      renderWithRedux(<CartDrawer />, {
        preloadedState: openCartState,
      });

      expect(screen.getByText("Carrinho")).toBeInTheDocument();
      expect(screen.getByTestId("cart-total-items")).toHaveTextContent("2");
    });

    it("deve mostrar lista de itens", () => {
      renderWithRedux(<CartDrawer />, {
        preloadedState: openCartState,
      });

      expect(screen.getByTestId("cart-items-list")).toBeInTheDocument();
      expect(screen.getByTestId("cart-item-1")).toBeInTheDocument();
    });

    it("deve mostrar total formatado", () => {
      renderWithRedux(<CartDrawer />, {
        preloadedState: openCartState,
      });

      expect(screen.getByTestId("cart-total-price")).toHaveTextContent(
        "R$ 199,98",
      );
      expect(screen.getByText("2 itens")).toBeInTheDocument();
    });

    it("deve mostrar botão de finalizar compra", () => {
      renderWithRedux(<CartDrawer />, {
        preloadedState: openCartState,
      });

      const checkoutButton = screen.getByTestId("checkout-button");
      expect(checkoutButton).toBeInTheDocument();
      expect(checkoutButton).toHaveTextContent("Finalizar Compra");
    });
  });

  describe("interações", () => {
    const openCartState = {
      cart: {
        ...mockCartState.cart,
        isOpen: true,
      },
    };

    it("deve fechar drawer ao clicar no botão fechar", async () => {
      const user = userEvent.setup();
      const { store } = renderWithRedux(<CartDrawer />, {
        preloadedState: openCartState,
      });

      const closeButton = screen.getByTestId("close-cart-button");
      await user.click(closeButton);

      const state = store.getState();
      expect(state.cart.isOpen).toBe(false);
    });

    it("deve finalizar compra e limpar carrinho", async () => {
      const user = userEvent.setup();
      const { store } = renderWithRedux(<CartDrawer />, {
        preloadedState: openCartState,
      });

      const checkoutButton = screen.getByTestId("checkout-button");
      await user.click(checkoutButton);

      expect(mockAlert).toHaveBeenCalledWith(
        "Compra finalizada! Total: R$\u00a0199,98\n\nObrigado pela preferência!",
      );

      const state = store.getState();
      expect(state.cart.items).toHaveLength(0);
      expect(state.cart.total).toBe(0);
      expect(state.cart.isOpen).toBe(false);
    });

    it("deve ter aria-label correto no botão fechar", () => {
      renderWithRedux(<CartDrawer />, {
        preloadedState: openCartState,
      });

      const closeButton = screen.getByTestId("close-cart-button");
      expect(closeButton).toHaveAttribute("aria-label", "Fechar carrinho");
    });
  });

  describe("formatação de quantidade", () => {
    it('deve mostrar "item" no singular', () => {
      const singleItemState = {
        cart: {
          items: [
            {
              id: 1,
              title: "Produto Teste",
              price: 99.99,
              image: "/test-image.jpg",
              quantity: 1,
            },
          ],
          isOpen: true,
          total: 99.99,
        },
      };

      renderWithRedux(<CartDrawer />, {
        preloadedState: singleItemState,
      });

      expect(screen.getByText("1 item")).toBeInTheDocument();
    });

    it('deve mostrar "itens" no plural', () => {
      renderWithRedux(<CartDrawer />, {
        preloadedState: {
          cart: {
            ...mockCartState.cart,
            isOpen: true,
          },
        },
      });

      expect(screen.getByText("2 itens")).toBeInTheDocument();
    });
  });
});
