import { rateLimiter } from "@/features/contact/utils/rateLimiter";

// Mock simples do localStorage
const mockLocalStorage = {
  store: {} as Record<string, string>,
  getItem: jest.fn(
    (key: string): string | null => mockLocalStorage.store[key] || null,
  ) as jest.MockedFunction<(key: string) => string | null>,
  setItem: jest.fn((key: string, value: string): void => {
    mockLocalStorage.store[key] = value;
  }) as jest.MockedFunction<(key: string, value: string) => void>,
  removeItem: jest.fn((key: string): void => {
    delete mockLocalStorage.store[key];
  }) as jest.MockedFunction<(key: string) => void>,
  clear: jest.fn((): void => {
    mockLocalStorage.store = {};
  }) as jest.MockedFunction<() => void>,
  get length(): number {
    return Object.keys(mockLocalStorage.store).length;
  },
  key: jest.fn((index: number): string | null => {
    const keys = Object.keys(mockLocalStorage.store);
    return keys[index] || null;
  }) as jest.MockedFunction<(index: number) => string | null>,
};

Object.defineProperty(window, "localStorage", {
  value: mockLocalStorage,
});

describe("rateLimiter", () => {
  beforeEach(() => {
    mockLocalStorage.clear();
    jest.clearAllMocks();
  });

  describe("canSubmit", () => {
    it("deve permitir submissão quando não há registros", () => {
      expect(rateLimiter.canSubmit()).toBe(true);
    });

    it("deve retornar true quando localStorage falha", () => {
      mockLocalStorage.getItem.mockImplementation(() => {
        throw new Error("localStorage error");
      });

      expect(rateLimiter.canSubmit()).toBe(true);
    });
  });

  describe("recordSubmission", () => {
    it("deve falhar silenciosamente quando localStorage não está disponível", () => {
      mockLocalStorage.setItem.mockImplementation(() => {
        throw new Error("localStorage error");
      });

      expect(() => rateLimiter.recordSubmission()).not.toThrow();
    });
  });

  describe("getRemainingTime", () => {
    it("deve retornar 0 quando não há registros", () => {
      expect(rateLimiter.getRemainingTime()).toBe(0);
    });
  });

  describe("getRemainingSubmissions", () => {
    it("deve retornar máximo quando não há registros", () => {
      expect(rateLimiter.getRemainingSubmissions()).toBe(3);
    });

    it("deve retornar máximo quando localStorage falha", () => {
      mockLocalStorage.getItem.mockImplementation(() => {
        throw new Error("localStorage error");
      });

      expect(rateLimiter.getRemainingSubmissions()).toBe(3);
    });
  });
});
