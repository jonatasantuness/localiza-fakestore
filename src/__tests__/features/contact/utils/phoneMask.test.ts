import { phoneMask } from "@/features/contact/utils/phoneMask";

describe("phoneMask", () => {
  describe("apply", () => {
    it("deve retornar string vazia para valor vazio", () => {
      expect(phoneMask.apply("")).toBe("");
      expect(phoneMask.apply("   ")).toBe("");
    });

    it("deve formatar números com até 2 dígitos", () => {
      expect(phoneMask.apply("1")).toBe("1");
      expect(phoneMask.apply("11")).toBe("11");
    });

    it("deve formatar números com 3-6 dígitos", () => {
      expect(phoneMask.apply("119")).toBe("(11) 9");
      expect(phoneMask.apply("11999")).toBe("(11) 999");
      expect(phoneMask.apply("119999")).toBe("(11) 9999");
    });

    it("deve formatar números com 7-10 dígitos (telefone fixo)", () => {
      expect(phoneMask.apply("1199991")).toBe("(11) 9999-1");
      expect(phoneMask.apply("11999912")).toBe("(11) 9999-12");
      expect(phoneMask.apply("119999123")).toBe("(11) 9999-123");
      expect(phoneMask.apply("1199991234")).toBe("(11) 9999-1234");
    });

    it("deve formatar números com 11 dígitos (celular)", () => {
      expect(phoneMask.apply("11999912345")).toBe("(11) 99991-2345");
    });

    it("deve remover caracteres não numéricos", () => {
      expect(phoneMask.apply("(11) 99991-2345")).toBe("(11) 99991-2345");
      expect(phoneMask.apply("11 99991 2345")).toBe("(11) 99991-2345");
      expect(phoneMask.apply("11.99991.2345")).toBe("(11) 99991-2345");
    });

    it("deve limitar a 11 dígitos", () => {
      expect(phoneMask.apply("119999123456789")).toBe("(11) 99991-2345");
    });
  });

  describe("clean", () => {
    it("deve remover todos os caracteres não numéricos", () => {
      expect(phoneMask.clean("(11) 99999-1234")).toBe("11999991234");
      expect(phoneMask.clean("11 99999 1234")).toBe("11999991234");
      expect(phoneMask.clean("11.99999.1234")).toBe("11999991234");
      expect(phoneMask.clean("abc123def456")).toBe("123456");
    });

    it("deve retornar string vazia para entrada vazia", () => {
      expect(phoneMask.clean("")).toBe("");
      expect(phoneMask.clean("abc")).toBe("");
    });
  });

  describe("isValid", () => {
    it("deve validar telefones fixos (10 dígitos)", () => {
      expect(phoneMask.isValid("1199991234")).toBe(true);
      expect(phoneMask.isValid("(11) 9999-1234")).toBe(true);
    });

    it("deve validar celulares (11 dígitos)", () => {
      expect(phoneMask.isValid("11999991234")).toBe(true);
      expect(phoneMask.isValid("(11) 99999-1234")).toBe(true);
    });

    it("deve invalidar números com menos de 10 dígitos", () => {
      expect(phoneMask.isValid("119999123")).toBe(false);
      expect(phoneMask.isValid("1199")).toBe(false);
    });

    it("deve invalidar números com mais de 11 dígitos", () => {
      expect(phoneMask.isValid("119999123456")).toBe(false);
      expect(phoneMask.isValid("1199991234567")).toBe(false);
    });

    it("deve invalidar strings vazias ou apenas caracteres", () => {
      expect(phoneMask.isValid("")).toBe(false);
      expect(phoneMask.isValid("abc")).toBe(false);
      expect(phoneMask.isValid("()- ")).toBe(false);
    });
  });
});
