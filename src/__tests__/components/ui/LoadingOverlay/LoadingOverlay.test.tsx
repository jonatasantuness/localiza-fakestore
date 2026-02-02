import { render, screen } from "@testing-library/react";
import { LoadingOverlay } from "@/components/ui/LoadingOverlay";
import { TestThemeProvider } from "@/__tests__/utils/test-theme-provider";

interface LoadingOverlayProps {
  open: boolean;
  message?: string;
}

const renderLoadingOverlay = (props: LoadingOverlayProps) => {
  return render(
    <TestThemeProvider>
      <LoadingOverlay {...props} />
    </TestThemeProvider>,
  );
};

describe("LoadingOverlay", () => {
  it("deve renderizar quando open é true", () => {
    renderLoadingOverlay({ open: true });

    expect(screen.getByTestId("loading-overlay")).toBeInTheDocument();
    expect(screen.getByTestId("loading-content")).toBeInTheDocument();
  });

  it("não deve renderizar quando open é false", () => {
    renderLoadingOverlay({ open: false });

    const overlay = screen.queryByTestId("loading-overlay");
    expect(overlay).toHaveStyle({ visibility: "hidden" });
  });

  it("deve exibir mensagem padrão quando não fornecida", () => {
    renderLoadingOverlay({ open: true });

    expect(screen.getByTestId("loading-message")).toHaveTextContent(
      "Carregando...",
    );
  });

  it("deve exibir mensagem customizada quando fornecida", () => {
    const customMessage = "Processando dados...";
    renderLoadingOverlay({ open: true, message: customMessage });

    expect(screen.getByTestId("loading-message")).toHaveTextContent(
      customMessage,
    );
  });

  it("deve renderizar spinner de loading", () => {
    renderLoadingOverlay({ open: true });

    const spinner = screen.getByTestId("loading-spinner");
    expect(spinner).toBeInTheDocument();
    expect(spinner).toHaveAttribute("aria-hidden", "true");
  });

  it("deve ter atributos de acessibilidade corretos", () => {
    const message = "Salvando alterações...";
    renderLoadingOverlay({ open: true, message });

    const overlay = screen.getByTestId("loading-overlay");
    expect(overlay).toHaveAttribute("role", "dialog");
    expect(overlay).toHaveAttribute("aria-modal", "true");
    expect(overlay).toHaveAttribute("aria-label", message);
  });

  it("deve ter estrutura de layout correta", () => {
    renderLoadingOverlay({ open: true });

    const content = screen.getByTestId("loading-content");
    expect(content).toBeInTheDocument();

    const spinner = screen.getByTestId("loading-spinner");
    const message = screen.getByTestId("loading-message");

    expect(content).toContainElement(spinner);
    expect(content).toContainElement(message);
  });
});
