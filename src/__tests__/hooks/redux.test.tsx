import { renderHook } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { useAppDispatch, useAppSelector } from "../../hooks/redux";
import cartReducer, { addToCart } from "../../store/slices/cartSlice";

const createTestStore = () => {
  return configureStore({
    reducer: {
      cart: cartReducer,
    },
  });
};

const createWrapper = (store: ReturnType<typeof createTestStore>) => {
  const Wrapper = ({ children }: { children: React.ReactNode }) => (
    <Provider store={store}>{children}</Provider>
  );
  Wrapper.displayName = "ReduxWrapper";
  return Wrapper;
};

describe("Redux Hooks", () => {
  describe("useAppDispatch", () => {
    it("deve retornar função dispatch tipada", () => {
      const store = createTestStore();
      const wrapper = createWrapper(store);

      const { result } = renderHook(() => useAppDispatch(), { wrapper });

      expect(typeof result.current).toBe("function");
    });

    it("deve despachar actions corretamente", () => {
      const store = createTestStore();
      const wrapper = createWrapper(store);

      const { result } = renderHook(() => useAppDispatch(), { wrapper });

      const mockProduct = {
        id: 1,
        title: "Produto Teste",
        price: 99.99,
        image: "/test.jpg",
      };

      result.current(addToCart(mockProduct));

      const state = store.getState();
      expect(state.cart.items).toHaveLength(1);
      expect(state.cart.items[0]).toEqual({
        ...mockProduct,
        quantity: 1,
      });
    });
  });

  describe("useAppSelector", () => {
    it("deve selecionar estado do carrinho corretamente", () => {
      const store = createTestStore();
      const wrapper = createWrapper(store);

      // Adicionar item ao carrinho primeiro
      store.dispatch(
        addToCart({
          id: 1,
          title: "Produto Teste",
          price: 99.99,
          image: "/test.jpg",
        }),
      );

      const { result } = renderHook(
        () => useAppSelector((state) => state.cart),
        { wrapper },
      );

      expect(result.current.items).toHaveLength(1);
      expect(result.current.total).toBe(99.99);
      expect(result.current.isOpen).toBe(true);
    });

    it("deve selecionar quantidade total de itens", () => {
      const store = createTestStore();
      const wrapper = createWrapper(store);

      // Adicionar múltiplos itens
      store.dispatch(
        addToCart({
          id: 1,
          title: "Produto 1",
          price: 50.0,
          image: "/test1.jpg",
        }),
      );

      store.dispatch(
        addToCart({
          id: 1,
          title: "Produto 1",
          price: 50.0,
          image: "/test1.jpg",
        }),
      ); // Incrementa quantidade

      store.dispatch(
        addToCart({
          id: 2,
          title: "Produto 2",
          price: 30.0,
          image: "/test2.jpg",
        }),
      );

      const { result } = renderHook(
        () =>
          useAppSelector((state) =>
            state.cart.items.reduce((sum, item) => sum + item.quantity, 0),
          ),
        { wrapper },
      );

      expect(result.current).toBe(3); // 2 + 1
    });

    it("deve ter tipos corretos", () => {
      const store = createTestStore();
      const wrapper = createWrapper(store);

      const { result } = renderHook(
        () =>
          useAppSelector((state) => ({
            items: state.cart.items,
            total: state.cart.total,
            isOpen: state.cart.isOpen,
          })),
        { wrapper },
      );

      // TypeScript deve inferir os tipos corretamente
      expect(Array.isArray(result.current.items)).toBe(true);
      expect(typeof result.current.total).toBe("number");
      expect(typeof result.current.isOpen).toBe("boolean");
    });
  });
});
