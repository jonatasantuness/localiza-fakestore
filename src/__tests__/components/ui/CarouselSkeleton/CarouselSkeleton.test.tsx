import { render, screen } from "@testing-library/react";
import { CarouselSkeleton } from "@/components/ui/CarouselSkeleton";
import { TestThemeProvider } from "@/__tests__/utils/test-theme-provider";

const renderCarouselSkeleton = () => {
  return render(
    <TestThemeProvider>
      <CarouselSkeleton />
    </TestThemeProvider>,
  );
};

describe("CarouselSkeleton", () => {
  it("deve renderizar o skeleton do carrossel", () => {
    renderCarouselSkeleton();

    expect(screen.getByTestId("carousel-skeleton")).toBeInTheDocument();
  });

  it("deve ter as dimensoes corretas", () => {
    renderCarouselSkeleton();

    const skeleton = screen.getByTestId("carousel-skeleton");

    expect(skeleton).toHaveStyle({
      width: "100%",
      height: "400px",
    });
  });

  it("deve renderizar um skeleton retangular", () => {
    renderCarouselSkeleton();

    const skeletonElement = screen.getByText("", {
      selector: ".MuiSkeleton-rectangular",
    });

    expect(skeletonElement).toHaveClass("MuiSkeleton-rectangular");
  });

  it("deve ter animacao wave", () => {
    renderCarouselSkeleton();

    const skeletonElement = screen.getByText("", {
      selector: ".MuiSkeleton-wave",
    });

    expect(skeletonElement).toHaveClass("MuiSkeleton-wave");
  });

  it("deve ocupar toda a largura e altura do container", () => {
    renderCarouselSkeleton();

    const skeletonElement = screen.getByText("", {
      selector: ".MuiSkeleton-rectangular",
    });

    expect(skeletonElement).toHaveStyle({
      width: "100%",
      height: "100%",
    });
  });
});
