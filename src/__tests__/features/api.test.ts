import { api } from "@/features/products/services/api";

// Mock fetch
const mockFetch = jest.fn();
global.fetch = mockFetch;

describe("Serviço de API", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("products.getAll", () => {
    it("busca todos os produtos com sucesso", async () => {
      const mockResponse = [
        { id: 1, title: "Product 1" },
        { id: 2, title: "Product 2" },
      ];

      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      } as Response);

      const result = await api.products.getAll();

      expect(mockFetch).toHaveBeenCalledWith(
        "https://fakestoreapi.com/products",
      );
      expect(result).toEqual(mockResponse);
    });

    it("lança erro quando fetch falha", async () => {
      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 500,
      } as Response);

      await expect(api.products.getAll()).rejects.toThrow(
        "Failed to fetch products",
      );
    });
  });

  describe("products.getById", () => {
    it("busca produto por ID com sucesso", async () => {
      const mockProduct = { id: 1, title: "Product 1" };

      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockProduct,
      } as Response);

      const result = await api.products.getById(1);

      expect(mockFetch).toHaveBeenCalledWith(
        "https://fakestoreapi.com/products/1",
      );
      expect(result).toEqual(mockProduct);
    });
  });

  describe("products.getCategories", () => {
    it("busca categorias com sucesso", async () => {
      const mockCategories = ["electronics", "clothing"];

      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockCategories,
      } as Response);

      const result = await api.products.getCategories();

      expect(mockFetch).toHaveBeenCalledWith(
        "https://fakestoreapi.com/products/categories",
      );
      expect(result).toEqual(mockCategories);
    });
  });

  describe("products.getByCategory", () => {
    it("busca produtos por categoria com sucesso", async () => {
      const mockProducts = [{ id: 1, category: "electronics" }];

      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockProducts,
      } as Response);

      const result = await api.products.getByCategory("electronics");

      expect(mockFetch).toHaveBeenCalledWith(
        "https://fakestoreapi.com/products/category/electronics",
      );
      expect(result).toEqual(mockProducts);
    });
  });
});
