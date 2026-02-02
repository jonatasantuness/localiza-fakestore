export const phoneMask = {
  apply(value: string): string {
    if (!value) return "";

    // Remove tudo que não é número
    const numbers = value.replace(/\D/g, "");

    // Aplica máscara baseada no tamanho
    if (numbers.length <= 2) {
      return numbers;
    }
    if (numbers.length <= 6) {
      return `(${numbers.slice(0, 2)}) ${numbers.slice(2)}`;
    }
    if (numbers.length <= 10) {
      return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 6)}-${numbers.slice(6)}`;
    }
    // Celular com 11 dígitos
    return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 7)}-${numbers.slice(7, 11)}`;
  },

  clean(value: string): string {
    return value.replace(/\D/g, "");
  },

  isValid(value: string): boolean {
    const numbers = this.clean(value);
    return numbers.length === 10 || numbers.length === 11;
  },
};
