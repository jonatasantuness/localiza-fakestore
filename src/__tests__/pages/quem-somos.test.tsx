import { render, screen } from "@testing-library/react";
import AboutPage, { metadata } from "@/app/quem-somos/page";
import { MuiProvider } from "@/providers/MuiProvider";
import { ReactQueryProvider } from "@/providers/ReactQueryProvider";
import { ReduxProvider } from "@/providers/ReduxProvider";

// Mock do Next.js Image
jest.mock("next/image", () => ({
  __esModule: true,
  default: ({
    src,
    alt,
    priority,
    ...props
  }: {
    src: string;
    alt: string;
    priority?: boolean;
    [key: string]: unknown;
  }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} data-priority={priority} {...props} />
  ),
}));

const renderWithProviders = (component: React.ReactElement) => {
  return render(
    <ReduxProvider>
      <ReactQueryProvider>
        <MuiProvider>{component}</MuiProvider>
      </ReactQueryProvider>
    </ReduxProvider>,
  );
};

describe("Página Quem Somos", () => {
  it("deve ter metadata correto", () => {
    expect(metadata.title).toBe("Quem Somos | Localiza Fakestore");
    expect(metadata.description).toBe(
      "Conheça nossa história e tradição na fabricação de sorvetes artesanais de alta qualidade.",
    );
    expect(metadata.keywords).toBe(
      "quem somos, história, sorvetes artesanais, tradição, qualidade",
    );
  });

  it("deve renderizar o componente AboutContent", () => {
    renderWithProviders(<AboutPage />);

    expect(screen.getByTestId("about-content")).toBeInTheDocument();
  });

  it("deve renderizar o PageHeader com título correto", () => {
    renderWithProviders(<AboutPage />);

    const title = screen.getByRole("heading", { level: 1, name: "Quem Somos" });
    expect(title).toBeInTheDocument();
    expect(title).toHaveAttribute("id", "about-title");

    expect(
      screen.getByText("Nossa história e tradição em sorvetes artesanais"),
    ).toBeInTheDocument();
  });
});
