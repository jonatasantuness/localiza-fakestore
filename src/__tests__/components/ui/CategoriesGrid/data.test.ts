import { getCategoriesWithIcons } from "@/components/ui/CategoriesGrid/data";
import { PhoneAndroid, Diamond, Man, Woman } from "@mui/icons-material";

// Mock da API
jest.mock("@/features/products/services/api", () => ({
  api: {
    products: {
      getCategories: jest.fn(),
    },
  },
}));

import { api } from "@/features/products/services/api";
const mockGetCategories = api.products.getCategories as jest.MockedFunction<
  typeof api.products.getCategories
>;

describe("CategoriesGrid data", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("getCategoriesWithIcons", () => {
    it("deve mapear categorias conhecidas com ícones corretos", async () => {
      const mockCategories = [
        "electronics",
        "jewelery",
        "men's clothing",
        "women's clothing",
      ];
      mockGetCategories.mockResolvedValue(mockCategories);

      const result = await getCategoriesWithIcons();

      expect(result).toHaveLength(4);

      expect(result[0]).toEqual({
        name: "electronics",
        displayName: "Eletrônicos",
        icon: PhoneAndroid,
        description: "Tecnologia e gadgets modernos",
      });

      expect(result[1]).toEqual({
        name: "jewelery",
        displayName: "Joias",
        icon: Diamond,
        description: "Acessórios elegantes e sofisticados",
      });

      expect(result[2]).toEqual({
        name: "men's clothing",
        displayName: "Moda Masculina",
        icon: Man,
        description: "Roupas e acessórios masculinos",
      });

      expect(result[3]).toEqual({
        name: "women's clothing",
        displayName: "Moda Feminina",
        icon: Woman,
        description: "Roupas e acessórios femininos",
      });
    });

    it("deve usar fallback para categorias desconhecidas", async () => {
      const mockCategories = ["unknown-category", "another-unknown"];
      mockGetCategories.mockResolvedValue(mockCategories);

      const result = await getCategoriesWithIcons();

      expect(result).toHaveLength(2);

      expect(result[0]).toEqual({
        name: "unknown-category",
        displayName: "unknown-category",
        icon: PhoneAndroid,
        description: "Produtos diversos",
      });

      expect(result[1]).toEqual({
        name: "another-unknown",
        displayName: "another-unknown",
        icon: PhoneAndroid,
        description: "Produtos diversos",
      });
    });

    it("deve misturar categorias conhecidas e desconhecidas", async () => {
      const mockCategories = ["electronics", "unknown-category", "jewelery"];
      mockGetCategories.mockResolvedValue(mockCategories);

      const result = await getCategoriesWithIcons();

      expect(result).toHaveLength(3);

      expect(result[0]).toEqual({
        name: "electronics",
        displayName: "Eletrônicos",
        icon: PhoneAndroid,
        description: "Tecnologia e gadgets modernos",
      });

      expect(result[1]).toEqual({
        name: "unknown-category",
        displayName: "unknown-category",
        icon: PhoneAndroid,
        description: "Produtos diversos",
      });

      expect(result[2]).toEqual({
        name: "jewelery",
        displayName: "Joias",
        icon: Diamond,
        description: "Acessórios elegantes e sofisticados",
      });
    });

    it("deve retornar array vazio quando API retorna array vazio", async () => {
      mockGetCategories.mockResolvedValue([]);

      const result = await getCategoriesWithIcons();

      expect(result).toEqual([]);
    });

    it("deve propagar erro quando API falha", async () => {
      const mockError = new Error("API Error");
      mockGetCategories.mockRejectedValue(mockError);

      await expect(getCategoriesWithIcons()).rejects.toThrow("API Error");
    });
  });
});
