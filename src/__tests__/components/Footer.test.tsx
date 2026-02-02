import { screen } from "@testing-library/react";
import { Footer } from "@/components/layout/Footer/Footer";
import { render } from "@/__tests__/utils/test-utils";

describe("Componente Footer", () => {
  it("renderiza informações da empresa corretamente", () => {
    render(<Footer />);

    expect(screen.getByText("Localiza Store")).toBeInTheDocument();
    expect(
      screen.getByText("Acompanhe nossas redes sociais:"),
    ).toBeInTheDocument();
  });

  it("renderiza links legais", () => {
    render(<Footer />);

    expect(screen.getByText("Política de Privacidade")).toBeInTheDocument();
    expect(screen.getByText("Termos de Uso")).toBeInTheDocument();
  });

  it("renderiza ícones de redes sociais", () => {
    render(<Footer />);

    expect(screen.getByLabelText("Seguir no Facebook")).toBeInTheDocument();
    expect(screen.getByLabelText("Seguir no Instagram")).toBeInTheDocument();
    expect(screen.getByLabelText("Seguir no YouTube")).toBeInTheDocument();
  });

  it("exibe copyright com desenvolvedor", () => {
    render(<Footer />);

    expect(
      screen.getByText(/Desenvolvido por Jonatas Antunes/),
    ).toBeInTheDocument();
  });

  it("possui estrutura de acessibilidade adequada", () => {
    render(<Footer />);

    const footer = screen.getByRole("contentinfo");
    expect(footer).toBeInTheDocument();
  });
});
