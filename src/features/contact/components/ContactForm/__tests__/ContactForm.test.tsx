import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ContactForm } from "../ContactForm";
import { rateLimiter } from "../../../utils/rateLimiter";
import { emailService } from "../../../services/emailService";

// Mocks
jest.mock("../../../utils/rateLimiter");
jest.mock("../../../services/emailService");

const mockRateLimiter = rateLimiter as jest.Mocked<typeof rateLimiter>;
const mockEmailService = emailService as jest.Mocked<typeof emailService>;

describe("ContactForm", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockRateLimiter.canSubmit.mockReturnValue(true);
    mockRateLimiter.getRemainingTime.mockReturnValue(0);
    mockEmailService.init.mockImplementation(() => {});
    mockEmailService.sendContactEmail.mockResolvedValue({
      success: true,
      message: "E-mail enviado com sucesso!",
    });
  });

  it("deve renderizar todos os campos do formulário", () => {
    render(<ContactForm />);

    expect(screen.getByTestId("name-input")).toBeInTheDocument();
    expect(screen.getByTestId("email-input")).toBeInTheDocument();
    expect(screen.getByTestId("ddd-input")).toBeInTheDocument();
    expect(screen.getByTestId("phone-input")).toBeInTheDocument();
    expect(screen.getByTestId("message-input")).toBeInTheDocument();
    expect(screen.getByTestId("submit-button")).toBeInTheDocument();
  });

  it("deve aceitar apenas números nos campos DDD e telefone", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);

    const dddInput = screen.getByTestId("ddd-input").querySelector("input")!;
    const phoneInput = screen
      .getByTestId("phone-input")
      .querySelector("input")!;

    await user.type(dddInput, "abc11");
    await user.type(phoneInput, "abc123456789");

    expect(dddInput.value).toBe("11");
    expect(phoneInput.value).toBe("123456789");
  });

  it("deve limitar o tamanho dos campos", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);

    const dddInput = screen.getByTestId("ddd-input").querySelector("input")!;
    const phoneInput = screen
      .getByTestId("phone-input")
      .querySelector("input")!;

    await user.type(dddInput, "123456");
    await user.type(phoneInput, "1234567890123");

    expect(dddInput.value).toBe("12");
    expect(phoneInput.value).toBe("123456789");
  });

  it("deve mostrar contador de caracteres da mensagem", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);

    const messageInput = screen
      .getByTestId("message-input")
      .querySelector("textarea")!;
    const counter = screen.getByTestId("message-counter");

    expect(counter).toHaveTextContent("0/300 caracteres");

    await user.type(messageInput, "Teste");
    expect(counter).toHaveTextContent("5/300 caracteres");
  });

  it("deve enviar formulário com dados válidos", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);

    // Preencher campos
    await user.type(
      screen.getByTestId("name-input").querySelector("input")!,
      "João Silva",
    );
    await user.type(
      screen.getByTestId("email-input").querySelector("input")!,
      "joao@email.com",
    );
    await user.type(
      screen.getByTestId("ddd-input").querySelector("input")!,
      "11",
    );
    await user.type(
      screen.getByTestId("phone-input").querySelector("input")!,
      "987654321",
    );
    await user.type(
      screen.getByTestId("message-input").querySelector("textarea")!,
      "Mensagem teste",
    );

    // Submeter formulário
    await user.click(screen.getByTestId("submit-button"));

    await waitFor(() => {
      expect(mockEmailService.sendContactEmail).toHaveBeenCalledWith({
        name: "João Silva",
        email: "joao@email.com",
        phone: "11987654321",
        message: "Mensagem teste",
      });
    });

    expect(
      screen.getByText(
        "Mensagem enviada com sucesso! Entraremos em contato em breve.",
      ),
    ).toBeInTheDocument();
  });

  it("deve mostrar alerta quando limite de envios for atingido", () => {
    mockRateLimiter.canSubmit.mockReturnValue(false);
    mockRateLimiter.getRemainingTime.mockReturnValue(300000); // 5 minutos

    render(<ContactForm />);

    expect(screen.getByTestId("rate-limit-alert")).toBeInTheDocument();
    expect(
      screen.getByText(
        "Limite de envios atingido. Tente novamente mais tarde.",
      ),
    ).toBeInTheDocument();
    expect(screen.queryByTestId("submit-button")).not.toBeInTheDocument();
  });

  it("deve mostrar erro quando envio falhar", async () => {
    const user = userEvent.setup();
    mockEmailService.sendContactEmail.mockResolvedValue({
      success: false,
      message: "Erro no envio",
    });

    render(<ContactForm />);

    // Preencher campos válidos
    await user.type(
      screen.getByTestId("name-input").querySelector("input")!,
      "João Silva",
    );
    await user.type(
      screen.getByTestId("email-input").querySelector("input")!,
      "joao@email.com",
    );
    await user.type(
      screen.getByTestId("ddd-input").querySelector("input")!,
      "11",
    );
    await user.type(
      screen.getByTestId("phone-input").querySelector("input")!,
      "987654321",
    );

    await user.click(screen.getByTestId("submit-button"));

    await waitFor(() => {
      expect(screen.getByText("Erro no envio")).toBeInTheDocument();
    });
  });

  it("deve limpar formulário após envio bem-sucedido", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);

    const nameInput = screen.getByTestId("name-input").querySelector("input")!;
    const emailInput = screen
      .getByTestId("email-input")
      .querySelector("input")!;

    // Preencher e enviar
    await user.type(nameInput, "João Silva");
    await user.type(emailInput, "joao@email.com");
    await user.type(
      screen.getByTestId("ddd-input").querySelector("input")!,
      "11",
    );
    await user.type(
      screen.getByTestId("phone-input").querySelector("input")!,
      "987654321",
    );

    await user.click(screen.getByTestId("submit-button"));

    await waitFor(() => {
      expect(nameInput.value).toBe("");
      expect(emailInput.value).toBe("");
    });
  });
});
