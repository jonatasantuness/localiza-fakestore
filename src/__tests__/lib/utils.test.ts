import { formatPrice, formatCategory } from "@/lib/utils";

describe("Utilitários", () => {
  describe("formatPrice", () => {
    it("formata preço corretamente", () => {
      expect(formatPrice(10.99)).toBe("$10.99");
      expect(formatPrice(100)).toBe("$100.00");
      expect(formatPrice(0)).toBe("$0.00");
    });

    it("lida com números decimais", () => {
      expect(formatPrice(9.5)).toBe("$9.50");
      expect(formatPrice(99.999)).toBe("$100.00");
    });
  });

  describe("formatCategory", () => {
    it("capitaliza primeira letra", () => {
      expect(formatCategory("electronics")).toBe("Electronics");
      expect(formatCategory("clothing")).toBe("Clothing");
    });

    it("lida com strings vazias", () => {
      expect(formatCategory("")).toBe("");
    });

    it("mantém outras letras em minúsculo", () => {
      expect(formatCategory("MEN'S CLOTHING")).toBe("Men's clothing");
    });
  });
});
