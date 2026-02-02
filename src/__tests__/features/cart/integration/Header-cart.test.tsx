import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Header } from "../../../../components/layout/Header";
import {
  renderWithRedux,
  mockCartState,
  emptyCartState,
} from "../../../utils/redux-test-utils";

// Mocks necessários
jest.mock("next/navigation", () => ({
  useRouter: () => ({
    push: jest.fn(),
    prefetch: jest.fn(),
  }),
}));

jest.mock("@tanstack/react-query", () => ({
  useQueryClient: () => ({
    prefetchQuery: jest.fn(),
  }),
}));

jest.mock("@mui/material", () => ({
  ...jest.requireActual("@mui/material"),
  useMediaQuery: () => false,
  useTheme: () => ({
    breakpoints: {
      down: () => false,
    },
  }),
}));

describe("Header - Integração com Carrinho", () => {
  it("deve mostrar badge com quantidade de itens", () => {
    renderWithRedux(<Header />, {
      preloadedState: mockCartState,
    });

    const cartButton = screen.getByTestId("cart-button");
    expect(cartButton).toBeInTheDocument();

    // Badge deve mostrar quantidade total (2 itens)
    const badge = screen.getByText("2");
    expect(badge).toBeInTheDocument();
  });

  it("não deve mostrar badge quando carrinho estiver vazio", () => {
    renderWithRedux(<Header />, {
      preloadedState: emptyCartState,
    });

    const cartButton = screen.getByTestId("cart-button");
    expect(cartButton).toBeInTheDocument();

    // Badge não deve aparecer quando quantidade é 0
    expect(screen.queryByText("0")).not.toBeInTheDocument();
  });

  it("deve abrir carrinho ao clicar no ícone", async () => {
    const user = userEvent.setup();
    const { store } = renderWithRedux(<Header />, {
      preloadedState: emptyCartState,
    });

    const cartButton = screen.getByTestId("cart-button");
    await user.click(cartButton);

    const state = store.getState();
    expect(state.cart.isOpen).toBe(true);
  });

  it("deve calcular quantidade total corretamente", () => {
    const multipleItemsState = {
      cart: {
        items: [
          {
            id: 1,
            title: "Produto 1",
            price: 99.99,
            image: "/test1.jpg",
            quantity: 3,
          },
          {
            id: 2,
            title: "Produto 2",
            price: 49.99,
            image: "/test2.jpg",
            quantity: 2,
          },
        ],
        isOpen: false,
        total: 399.95,
      },
    };

    renderWithRedux(<Header />, {
      preloadedState: multipleItemsState,
    });

    // Total de itens: 3 + 2 = 5
    const badge = screen.getByText("5");
    expect(badge).toBeInTheDocument();
  });
});
