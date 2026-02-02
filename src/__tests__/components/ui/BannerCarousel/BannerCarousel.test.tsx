import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { BannerCarousel } from "@/components/ui/BannerCarousel";
import { TestThemeProvider } from "@/__tests__/utils/test-theme-provider";

jest.mock("swiper/react", () => ({
  Swiper: ({
    children,
    onSwiper,
    ...props
  }: {
    children: React.ReactNode;
    onSwiper?: (swiper: unknown) => void;
    [key: string]: unknown;
  }) => {
    const mockSwiper = {
      slidePrev: jest.fn(),
      slideNext: jest.fn(),
      realIndex: 0,
    };

    if (onSwiper) {
      setTimeout(() => onSwiper(mockSwiper), 0);
    }

    return (
      <div data-testid="swiper-container" {...props}>
        {children}
      </div>
    );
  },
  SwiperSlide: ({
    children,
    ...props
  }: {
    children: React.ReactNode;
    [key: string]: unknown;
  }) => (
    <div data-testid="swiper-slide" {...props}>
      {children}
    </div>
  ),
}));

jest.mock("swiper/modules", () => ({
  Navigation: "Navigation",
  Pagination: "Pagination",
  Autoplay: "Autoplay",
  EffectFade: "EffectFade",
}));

jest.mock("swiper/css", () => ({}));
jest.mock("swiper/css/navigation", () => ({}));
jest.mock("swiper/css/pagination", () => ({}));
jest.mock("swiper/css/effect-fade", () => ({}));

const renderBannerCarousel = () => {
  return render(
    <TestThemeProvider>
      <BannerCarousel />
    </TestThemeProvider>,
  );
};

describe("BannerCarousel", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("deve renderizar o skeleton inicialmente", () => {
    renderBannerCarousel();

    expect(screen.getByTestId("carousel-skeleton")).toBeInTheDocument();
  });

  it("deve renderizar o carrossel apos o loading", async () => {
    renderBannerCarousel();

    await waitFor(() => {
      expect(screen.getByTestId("banner-carousel")).toBeInTheDocument();
    });
  });

  it("deve renderizar todos os slides dos banners", async () => {
    renderBannerCarousel();

    await waitFor(() => {
      expect(screen.getByTestId("banner-slide-blue")).toBeInTheDocument();
      expect(screen.getByTestId("banner-slide-chocolate")).toBeInTheDocument();
      expect(screen.getByTestId("banner-slide-manga")).toBeInTheDocument();
      expect(screen.getByTestId("banner-slide-vanilla")).toBeInTheDocument();
    });
  });

  it("deve renderizar as imagens com atributos corretos", async () => {
    renderBannerCarousel();

    await waitFor(() => {
      const images = screen.getAllByRole("img");
      expect(images).toHaveLength(4);

      const firstImage = images[0];
      expect(firstImage).toHaveAttribute("alt", "Sorvete azul refrescante");
    });
  });

  it("deve renderizar os botoes de navegacao", async () => {
    renderBannerCarousel();

    await waitFor(() => {
      expect(screen.getByTestId("carousel-prev-button")).toBeInTheDocument();
      expect(screen.getByTestId("carousel-next-button")).toBeInTheDocument();
    });
  });

  it("deve ter atributos de acessibilidade corretos", async () => {
    renderBannerCarousel();

    await waitFor(() => {
      const carousel = screen.getByTestId("banner-carousel");
      expect(carousel).toHaveAttribute(
        "aria-label",
        "Carrossel de banners promocionais",
      );
      expect(carousel).toHaveAttribute("aria-live", "polite");

      const prevButton = screen.getByTestId("carousel-prev-button");
      expect(prevButton).toHaveAttribute("aria-label", "Slide anterior");

      const nextButton = screen.getByTestId("carousel-next-button");
      expect(nextButton).toHaveAttribute("aria-label", "Próximo slide");
    });
  });

  it("deve permitir navegacao pelos botoes", async () => {
    renderBannerCarousel();

    await waitFor(() => {
      const prevButton = screen.getByTestId("carousel-prev-button");
      const nextButton = screen.getByTestId("carousel-next-button");

      fireEvent.click(prevButton);
      fireEvent.click(nextButton);

      expect(prevButton).toBeEnabled();
      expect(nextButton).toBeEnabled();
    });
  });

  it("deve ter slides com ARIA labels corretos", async () => {
    renderBannerCarousel();

    await waitFor(() => {
      const slides = screen.getAllByTestId(/banner-slide-/);

      slides.forEach((slide, index) => {
        expect(slide).toHaveAttribute("role", "group");
        expect(slide).toHaveAttribute("aria-roledescription", "slide");
        expect(slide).toHaveAttribute(
          "aria-label",
          expect.stringContaining(`${index + 1} de 4`),
        );
      });
    });
  });
});
