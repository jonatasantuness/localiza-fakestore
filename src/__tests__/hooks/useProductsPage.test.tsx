import { renderHook, act } from "@testing-library/react";
import { useProductsPage } from "@/features/products/hooks/useProductsPage";
import { TestQueryProvider } from "@/__tests__/utils/test-query-provider";

// Mock dos hooks de produtos
jest.mock("@/features/products/hooks/useProducts", () => ({
  useProducts: () => ({
    data: [
      { id: 1, title: "Produto 1", category: "electronics" },
      { id: 2, title: "Produto 2", category: "clothing" },
    ],
    isLoading: false,
    error: null,
  }),
  useCategories: () => ({
    data: ["electronics", "clothing"],
    isLoading: false,
  }),
}));

describe("Hook useProductsPage", () => {
  it("inicializa com valores padrão", () => {
    const { result } = renderHook(() => useProductsPage(), {
      wrapper: TestQueryProvider,
    });

    expect(result.current.selectedCategory).toBe("");
    expect(result.current.currentPage).toBe(1);
    expect(result.current.categories).toEqual(["electronics", "clothing"]);
  });

  it("filtra produtos por categoria", () => {
    const { result } = renderHook(() => useProductsPage(), {
      wrapper: TestQueryProvider,
    });

    act(() => {
      result.current.handleCategoryChange("electronics");
    });

    expect(result.current.selectedCategory).toBe("electronics");
    expect(result.current.filteredProducts).toHaveLength(1);
    expect(result.current.currentPage).toBe(1); // Reset page
  });

  it("muda página corretamente", () => {
    const { result } = renderHook(() => useProductsPage(), {
      wrapper: TestQueryProvider,
    });

    act(() => {
      result.current.handlePageChange(2);
    });

    expect(result.current.currentPage).toBe(2);
  });
});
