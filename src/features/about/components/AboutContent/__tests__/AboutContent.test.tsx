import { render, screen } from "@testing-library/react";
import { AboutContent } from "../AboutContent";
import { MuiProvider } from "@/providers/MuiProvider";

// Mock do Next.js Image
jest.mock("next/image", () => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const MockedImage = (props: any) => {
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    return <img {...props} alt={props.alt || ""} />;
  };
  MockedImage.displayName = "MockedImage";
  return {
    __esModule: true,
    default: MockedImage,
  };
});

const renderWithProviders = (component: React.ReactElement) => {
  return render(<MuiProvider>{component}</MuiProvider>);
};

describe("AboutContent", () => {
  it("deve renderizar o conteúdo sobre a empresa", () => {
    renderWithProviders(<AboutContent />);

    expect(screen.getByTestId("about-content")).toBeInTheDocument();
    expect(
      screen.getByLabelText("Conteúdo sobre a empresa"),
    ).toBeInTheDocument();
  });

  it("deve renderizar todas as seções definidas", () => {
    renderWithProviders(<AboutContent />);

    expect(screen.getByTestId("about-section-historia")).toBeInTheDocument();
    expect(screen.getByTestId("about-section-qualidade")).toBeInTheDocument();
  });

  it("deve renderizar títulos das seções", () => {
    renderWithProviders(<AboutContent />);

    expect(screen.getByTestId("about-title-historia")).toHaveTextContent(
      "Nossa História",
    );
    expect(screen.getByTestId("about-title-qualidade")).toHaveTextContent(
      "Compromisso com a Qualidade",
    );
  });

  it("deve renderizar textos das seções", () => {
    renderWithProviders(<AboutContent />);

    expect(screen.getByTestId("about-text-historia")).toHaveTextContent(
      /Lorem ipsum dolor sit amet/,
    );
    expect(screen.getByTestId("about-text-qualidade")).toHaveTextContent(
      /Excepteur sint occaecat/,
    );
  });

  it("deve renderizar imagens com atributos corretos", () => {
    renderWithProviders(<AboutContent />);

    const historiaImage = screen.getByTestId("about-image-historia");
    const qualidadeImage = screen.getByTestId("about-image-qualidade");

    expect(historiaImage).toHaveAttribute(
      "alt",
      "Fábrica de sorvetes artesanais com equipamentos modernos",
    );
    expect(qualidadeImage).toHaveAttribute(
      "alt",
      "Processo de fabricação de sorvetes com ingredientes naturais",
    );
  });

  it("deve ter estrutura semântica correta", () => {
    renderWithProviders(<AboutContent />);

    const section = screen.getByRole("region", {
      name: "Conteúdo sobre a empresa",
    });
    expect(section).toBeInTheDocument();

    const headings = screen.getAllByRole("heading", { level: 2 });
    expect(headings).toHaveLength(2);
  });

  it("deve aplicar estilos de container corretos", () => {
    renderWithProviders(<AboutContent />);

    const container = screen.getByTestId("about-content");
    expect(container).toHaveStyle({
      maxWidth: "1220px",
      margin: "0 auto",
    });
  });
});
