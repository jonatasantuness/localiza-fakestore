import { screen } from "@testing-library/react";
import { MainLayout } from "@/components/layout/MainLayout/MainLayout";
import { render } from "@/__tests__/utils/test-utils";

describe("Componente MainLayout", () => {
  it("renderiza header, conteúdo e footer", () => {
    render(
      <MainLayout>
        <div data-testid="test-content">Conteúdo de teste</div>
      </MainLayout>,
    );

    expect(screen.getByTestId("header")).toBeInTheDocument();
    expect(screen.getByTestId("test-content")).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });

  it("renderiza children corretamente", () => {
    const testContent = "Conteúdo personalizado";

    render(
      <MainLayout>
        <p>{testContent}</p>
      </MainLayout>,
    );

    expect(screen.getByText(testContent)).toBeInTheDocument();
  });

  it("possui estrutura de layout adequada", () => {
    render(
      <MainLayout>
        <div>Teste</div>
      </MainLayout>,
    );

    const main = screen.getByTestId("main-content");
    expect(main).toBeInTheDocument();
  });
});
