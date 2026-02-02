import { screen } from "@testing-library/react";
import { PageHeader } from "@/components/ui/PageHeader";
import { render } from "@/__tests__/utils/test-utils";

describe("Componente PageHeader", () => {
  it("renderiza título e subtítulo", () => {
    render(<PageHeader title="Título Teste" subtitle="Subtítulo teste" />);

    expect(screen.getByText("Título Teste")).toBeInTheDocument();
    expect(screen.getByText("Subtítulo teste")).toBeInTheDocument();
  });

  it("possui estrutura de acessibilidade adequada", () => {
    render(<PageHeader title="Título Teste" subtitle="Subtítulo teste" />);

    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
  });
});
