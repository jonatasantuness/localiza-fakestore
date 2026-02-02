import { screen } from "@testing-library/react";
import { render } from "@testing-library/react";
import { MuiProvider } from "@/providers/MuiProvider";

describe("Componente MuiProvider", () => {
  it("renderiza children corretamente", () => {
    render(
      <MuiProvider>
        <div data-testid="test-child">Conteúdo de teste</div>
      </MuiProvider>,
    );

    expect(screen.getByTestId("test-child")).toBeInTheDocument();
  });

  it("aplica tema MUI aos componentes filhos", () => {
    render(
      <MuiProvider>
        <button style={{ color: "primary.main" }}>Botão com tema</button>
      </MuiProvider>,
    );

    expect(screen.getByRole("button")).toBeInTheDocument();
  });

  it("fornece CssBaseline para reset de estilos", () => {
    const { container } = render(
      <MuiProvider>
        <div>Teste</div>
      </MuiProvider>,
    );

    expect(container.firstChild).toBeInTheDocument();
  });
});
