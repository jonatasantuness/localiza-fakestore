import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AddToCartButton } from "@/features/cart/components/AddToCartButton";
import {
  renderWithRedux,
  emptyCartState,
} from "../../../../utils/redux-test-utils";
import { Product } from "@/features/products/types/api";

const mockProduct: Product = {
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

describe("AddToCartButton", () => {
  it("deve renderizar botão com texto correto", () => {
    renderWithRedux(<AddToCartButton product={mockProduct} />, {
      preloadedState: emptyCartState,
    });

    const button = screen.getByTestId("add-to-cart-button");
    expect(button).toBeInTheDocument();
    expect(button).toHaveTextContent("Adicionar ao Carrinho");
  });

  it("deve ter aria-label correto", () => {
    renderWithRedux(<AddToCartButton product={mockProduct} />, {
      preloadedState: emptyCartState,
    });

    const button = screen.getByTestId("add-to-cart-button");
    expect(button).toHaveAttribute(
      "aria-label",
      "Adicionar Produto Teste ao carrinho",
    );
  });

  it("deve adicionar produto ao carrinho ao clicar", async () => {
    const user = userEvent.setup();
    const { store } = renderWithRedux(
      <AddToCartButton product={mockProduct} />,
      {
        preloadedState: emptyCartState,
      },
    );

    const button = screen.getByTestId("add-to-cart-button");
    await user.click(button);

    const state = store.getState();
    expect(state.cart.items).toHaveLength(1);
    expect(state.cart.items[0]).toEqual({
      id: 1,
      title: "Produto Teste",
      price: 99.99,
      image: "/test-image.jpg",
      quantity: 1,
    });
    expect(state.cart.total).toBe(99.99);
    expect(state.cart.isOpen).toBe(true);
  });

  it("deve incrementar quantidade se produto já existir", async () => {
    const user = userEvent.setup();
    const stateWithItem = {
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
        isOpen: false,
        total: 99.99,
      },
    };

    const { store } = renderWithRedux(
      <AddToCartButton product={mockProduct} />,
      {
        preloadedState: stateWithItem,
      },
    );

    const button = screen.getByTestId("add-to-cart-button");
    await user.click(button);

    const state = store.getState();
    expect(state.cart.items).toHaveLength(1);
    expect(state.cart.items[0].quantity).toBe(2);
    expect(state.cart.total).toBe(199.98);
  });

  it("deve renderizar com tamanho personalizado", () => {
    renderWithRedux(<AddToCartButton product={mockProduct} size="small" />, {
      preloadedState: emptyCartState,
    });

    const button = screen.getByTestId("add-to-cart-button");
    expect(button).toHaveClass("MuiButton-sizeSmall");
  });

  it("deve renderizar com largura total", () => {
    renderWithRedux(<AddToCartButton product={mockProduct} fullWidth />, {
      preloadedState: emptyCartState,
    });

    const button = screen.getByTestId("add-to-cart-button");
    expect(button).toHaveClass("MuiButton-fullWidth");
  });

  it("deve ter ícone de carrinho", () => {
    renderWithRedux(<AddToCartButton product={mockProduct} />, {
      preloadedState: emptyCartState,
    });

    const icon = screen.getByTestId("ShoppingCartRoundedIcon");
    expect(icon).toBeInTheDocument();
  });
});
