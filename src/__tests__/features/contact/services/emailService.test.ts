import {
  emailService,
  EmailResponse,
} from "@/features/contact/services/emailService";
import emailjs from "@emailjs/browser";

// Mock do EmailJS
jest.mock("@emailjs/browser", () => ({
  send: jest.fn(),
  init: jest.fn(),
}));

const mockEmailjs = emailjs as jest.Mocked<typeof emailjs>;

describe("emailService", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    // Mock do console.error para evitar logs nos testes
    jest.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe("sendContactEmail", () => {
    const mockEmailData = {
      name: "João Silva",
      email: "joao@example.com",
      phone: "(11) 99999-9999",
      message: "Mensagem de teste",
    };

    it("deve enviar email com sucesso", async () => {
      mockEmailjs.send.mockResolvedValue({ status: 200, text: "OK" });

      const result: EmailResponse =
        await emailService.sendContactEmail(mockEmailData);

      expect(result.success).toBe(true);
      expect(result.message).toBe("E-mail enviado com sucesso!");
      expect(mockEmailjs.send).toHaveBeenCalledTimes(1);
    });

    it("deve sanitizar dados antes do envio", async () => {
      mockEmailjs.send.mockResolvedValue({ status: 200, text: "OK" });

      const longData = {
        name: "A".repeat(150), // Nome muito longo
        email: "B".repeat(300) + "@example.com", // Email muito longo
        phone: "1".repeat(20), // Telefone muito longo
        message: "C".repeat(1500), // Mensagem muito longa
      };

      await emailService.sendContactEmail(longData);

      const callArgs = mockEmailjs.send.mock.calls[0];
      const sanitizedData = callArgs?.[2];

      expect(sanitizedData).toBeDefined();
      expect(sanitizedData!.from_name).toHaveLength(100);
      expect(sanitizedData!.from_email).toHaveLength(255);
      expect(sanitizedData!.phone).toHaveLength(15);
      expect(sanitizedData!.message).toHaveLength(1000);
    });

    it("deve incluir dados corretos na chamada do EmailJS", async () => {
      mockEmailjs.send.mockResolvedValue({ status: 200, text: "OK" });
      jest
        .spyOn(Date.prototype, "toLocaleString")
        .mockReturnValue("01/01/2023 12:00:00");

      await emailService.sendContactEmail(mockEmailData);

      const callArgs = mockEmailjs.send.mock.calls[0];
      const [serviceId, templateId, data, publicKey] = callArgs;

      expect(serviceId).toBeDefined();
      expect(templateId).toBeDefined();
      expect(publicKey).toBeDefined();
      expect(data).toEqual({
        to_email: "jotuness@gmail.com",
        from_name: "João Silva",
        from_email: "joao@example.com",
        phone: "(11) 99999-9999",
        message: "Mensagem de teste",
        timestamp: "01/01/2023 12:00:00",
      });
    });

    it("deve retornar erro quando EmailJS falha", async () => {
      mockEmailjs.send.mockRejectedValue(new Error("Network error"));

      const result: EmailResponse =
        await emailService.sendContactEmail(mockEmailData);

      expect(result.success).toBe(false);
      expect(result.message).toBe(
        "Erro ao enviar e-mail. Tente novamente mais tarde.",
      );
      expect(console.error).toHaveBeenCalledWith(
        "Erro ao enviar e-mail:",
        expect.any(Error),
      );
    });

    it("deve retornar erro quando status não é 200", async () => {
      mockEmailjs.send.mockResolvedValue({ status: 400, text: "Bad Request" });

      const result: EmailResponse =
        await emailService.sendContactEmail(mockEmailData);

      expect(result.success).toBe(false);
      expect(result.message).toBe(
        "Erro ao enviar e-mail. Tente novamente mais tarde.",
      );
    });
  });

  describe("init", () => {
    it("deve inicializar EmailJS quando window está disponível", () => {
      emailService.init();
      expect(mockEmailjs.init).toHaveBeenCalledWith("your_public_key");
    });
  });
});
