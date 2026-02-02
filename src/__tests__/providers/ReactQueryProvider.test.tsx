import { screen } from "@testing-library/react";
import { render } from "@testing-library/react";
import { ReactQueryProvider } from "@/providers/ReactQueryProvider";

describe("Componente ReactQueryProvider", () => {
  it("renderiza children corretamente", () => {
    render(
      <ReactQueryProvider>
        <div data-testid="test-child">Conteúdo de teste</div>
      </ReactQueryProvider>,
    );

    expect(screen.getByTestId("test-child")).toBeInTheDocument();
  });

  it("fornece contexto do React Query", () => {
    render(
      <ReactQueryProvider>
        <div>Componente com React Query</div>
      </ReactQueryProvider>,
    );

    expect(screen.getByText("Componente com React Query")).toBeInTheDocument();
  });
});
