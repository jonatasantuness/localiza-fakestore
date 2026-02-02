import cartReducer, {
  addToCart,
  removeFromCart,
  toggleCart,
  closeCart,
  clearCart,
  CartItem,
} from "../../../store/slices/cartSlice";

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  total: number;
}

describe("cartSlice", () => {
  const initialState: CartState = {
    items: [],
    isOpen: false,
    total: 0,
  };

  const mockProduct = {
    id: 1,
    title: "Produto Teste",
    price: 99.99,
    image: "/test-image.jpg",
  };

  it("deve retornar o estado inicial", () => {
    expect(cartReducer(undefined, { type: "unknown" })).toEqual(initialState);
  });

  describe("addToCart", () => {
    it("deve adicionar novo produto ao carrinho", () => {
      const actual = cartReducer(initialState, addToCart(mockProduct));

      expect(actual.items).toHaveLength(1);
      expect(actual.items[0]).toEqual({
        ...mockProduct,
        quantity: 1,
      });
      expect(actual.total).toBe(99.99);
      expect(actual.isOpen).toBe(true);
    });

    it("deve incrementar quantidade de produto existente", () => {
      const stateWithItem = {
        items: [{ ...mockProduct, quantity: 1 }],
        isOpen: false,
        total: 99.99,
      };

      const actual = cartReducer(stateWithItem, addToCart(mockProduct));

      expect(actual.items).toHaveLength(1);
      expect(actual.items[0].quantity).toBe(2);
      expect(actual.total).toBe(199.98);
      expect(actual.isOpen).toBe(true);
    });
  });

  describe("removeFromCart", () => {
    it("deve remover produto do carrinho", () => {
      const stateWithItem = {
        items: [{ ...mockProduct, quantity: 2 }],
        isOpen: true,
        total: 199.98,
      };

      const actual = cartReducer(stateWithItem, removeFromCart(1));

      expect(actual.items).toHaveLength(0);
      expect(actual.total).toBe(0);
    });

    it("não deve alterar estado se produto não existir", () => {
      const stateWithItem = {
        items: [{ ...mockProduct, quantity: 1 }],
        isOpen: true,
        total: 99.99,
      };

      const actual = cartReducer(stateWithItem, removeFromCart(999));

      expect(actual.items).toHaveLength(1);
      expect(actual.total).toBe(99.99);
    });
  });

  describe("toggleCart", () => {
    it("deve alternar estado do carrinho", () => {
      const actual = cartReducer(initialState, toggleCart());
      expect(actual.isOpen).toBe(true);

      const actualClosed = cartReducer(actual, toggleCart());
      expect(actualClosed.isOpen).toBe(false);
    });
  });

  describe("closeCart", () => {
    it("deve fechar o carrinho", () => {
      const openState = { ...initialState, isOpen: true };
      const actual = cartReducer(openState, closeCart());

      expect(actual.isOpen).toBe(false);
    });
  });

  describe("clearCart", () => {
    it("deve limpar todo o carrinho", () => {
      const stateWithItems = {
        items: [{ ...mockProduct, quantity: 2 }],
        isOpen: true,
        total: 199.98,
      };

      const actual = cartReducer(stateWithItems, clearCart());

      expect(actual.items).toHaveLength(0);
      expect(actual.total).toBe(0);
      expect(actual.isOpen).toBe(false);
    });
  });

  describe("cálculo de total", () => {
    it("deve calcular total corretamente com múltiplos produtos", () => {
      let state = initialState;

      // Adicionar primeiro produto
      state = cartReducer(state, addToCart(mockProduct));

      // Adicionar segundo produto
      const secondProduct = {
        id: 2,
        title: "Produto 2",
        price: 50.0,
        image: "/test-image-2.jpg",
      };
      state = cartReducer(state, addToCart(secondProduct));

      // Adicionar primeiro produto novamente (incrementar quantidade)
      state = cartReducer(state, addToCart(mockProduct));

      expect(state.total).toBe(249.98); // (99.99 * 2) + 50.00
      expect(state.items).toHaveLength(2);
      expect(state.items[0].quantity).toBe(2);
      expect(state.items[1].quantity).toBe(1);
    });
  });
});
