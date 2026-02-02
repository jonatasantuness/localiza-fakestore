import { configureStore, EnhancedStore } from "@reduxjs/toolkit";
import { Provider } from "react-redux";
import { ReactElement } from "react";
import { render, RenderOptions } from "@testing-library/react";
import cartReducer, { CartItem } from "../../store/slices/cartSlice";
import type { RootState } from "../../store";

function createTestStore(preloadedState: Partial<RootState> = {}) {
  return configureStore({
    reducer: {
      cart: cartReducer,
    },
    preloadedState: preloadedState as RootState,
  });
}

interface ExtendedRenderOptions extends Omit<RenderOptions, "wrapper"> {
  preloadedState?: Partial<RootState>;
  store?: EnhancedStore;
}

export function renderWithRedux(
  ui: ReactElement,
  {
    preloadedState = {},
    store = createTestStore(preloadedState),
    ...renderOptions
  }: ExtendedRenderOptions = {},
) {
  function Wrapper({ children }: { children: React.ReactNode }) {
    return <Provider store={store}>{children}</Provider>;
  }

  return {
    store,
    ...render(ui, { wrapper: Wrapper, ...renderOptions }),
  };
}

export const mockCartItem: CartItem = {
  id: 1,
  title: "Produto Teste",
  price: 99.99,
  image: "/test-image.jpg",
  quantity: 2,
};

export const mockCartState = {
  cart: {
    items: [mockCartItem],
    isOpen: false,
    total: 199.98,
  },
};

export const emptyCartState = {
  cart: {
    items: [],
    isOpen: false,
    total: 0,
  },
};
