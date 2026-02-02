import { renderHook, waitFor } from "@testing-library/react";
import {
  useProducts,
  useProduct,
  useCategories,
} from "@/features/products/hooks/useProducts";
import { TestQueryProvider } from "@/__tests__/utils/test-query-provider";
import {
  mockProducts,
  mockProduct,
  mockCategories,
} from "@/__tests__/utils/mock-data";
import { Product } from "@/features/products/types/api";

// Mock API
jest.mock("@/features/products/services/api");

import { api } from "@/features/products/services/api";

// Type the mocked API
const mockedApi = api as jest.Mocked<{
  products: {
    getAll: jest.MockedFunction<() => Promise<Product[]>>;
    getById: jest.MockedFunction<(id: number) => Promise<Product>>;
    getCategories: jest.MockedFunction<() => Promise<string[]>>;
    getByCategory: jest.MockedFunction<
      (category: string) => Promise<Product[]>
    >;
  };
}>;

describe("Hooks de produtos", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("useProducts", () => {
    it("busca produtos com sucesso", async () => {
      mockedApi.products.getAll.mockResolvedValue(mockProducts);

      const { result } = renderHook(() => useProducts(), {
        wrapper: TestQueryProvider,
      });

      await waitFor(() => {
        expect(result.current.isSuccess).toBe(true);
      });

      expect(result.current.data).toEqual(mockProducts);
      expect(mockedApi.products.getAll).toHaveBeenCalledTimes(1);
    });

    it("trata estado de erro corretamente", async () => {
      mockedApi.products.getAll.mockRejectedValue(new Error("Erro da API"));

      const { result } = renderHook(() => useProducts(), {
        wrapper: TestQueryProvider,
      });

      await waitFor(() => {
        expect(result.current.isError).toBe(true);
      });

      expect(result.current.error).toBeInstanceOf(Error);
    });
  });

  describe("useProduct", () => {
    it("busca produto individual com sucesso", async () => {
      mockedApi.products.getById.mockResolvedValue(mockProduct);

      const { result } = renderHook(() => useProduct(1), {
        wrapper: TestQueryProvider,
      });

      await waitFor(() => {
        expect(result.current.isSuccess).toBe(true);
      });

      expect(result.current.data).toEqual(mockProduct);
      expect(mockedApi.products.getById).toHaveBeenCalledWith(1);
    });

    it("não busca quando ID não é fornecido", () => {
      const { result } = renderHook(() => useProduct(0), {
        wrapper: TestQueryProvider,
      });

      expect(result.current.fetchStatus).toBe("idle");
      expect(mockedApi.products.getById).not.toHaveBeenCalled();
    });
  });

  describe("useCategories", () => {
    it("busca categorias com sucesso", async () => {
      mockedApi.products.getCategories.mockResolvedValue(mockCategories);

      const { result } = renderHook(() => useCategories(), {
        wrapper: TestQueryProvider,
      });

      await waitFor(() => {
        expect(result.current.isSuccess).toBe(true);
      });

      expect(result.current.data).toEqual(mockCategories);
      expect(mockedApi.products.getCategories).toHaveBeenCalledTimes(1);
    });
  });
});
