import { screen } from "@testing-library/react";
import { PageLoading } from "@/components/ui/PageLoading/PageLoading";
import { render } from "@/__tests__/utils/test-utils";

describe("Componente PageLoading", () => {
  it("renderiza indicador de carregamento", () => {
    render(<PageLoading />);

    expect(screen.getByRole("status")).toBeInTheDocument();
    expect(screen.getByText("Carregando...")).toBeInTheDocument();
  });

  it("possui atributos de acessibilidade adequados", () => {
    render(<PageLoading />);

    const loadingElement = screen.getByRole("status");
    expect(loadingElement).toHaveAttribute("aria-live", "polite");
  });

  it("exibe spinner de carregamento", () => {
    render(<PageLoading />);

    const spinner = screen.getByTestId("loading-spinner");
    expect(spinner).toBeInTheDocument();
  });
});
