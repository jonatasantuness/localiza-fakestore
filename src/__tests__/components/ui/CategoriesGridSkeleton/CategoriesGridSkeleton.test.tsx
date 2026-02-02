import { render, screen } from "@testing-library/react";
import { CategoriesGridSkeleton } from "@/components/ui/CategoriesGridSkeleton";
import { TestThemeProvider } from "@/__tests__/utils/test-theme-provider";

const renderCategoriesGridSkeleton = () => {
  return render(
    <TestThemeProvider>
      <CategoriesGridSkeleton />
    </TestThemeProvider>,
  );
};

describe("CategoriesGridSkeleton", () => {
  it("deve renderizar o skeleton do grid de categorias", () => {
    renderCategoriesGridSkeleton();

    expect(screen.getByTestId("categories-grid-skeleton")).toBeInTheDocument();
  });

  it("deve renderizar 4 cards skeleton", () => {
    renderCategoriesGridSkeleton();

    const skeletonCards = screen.getByTestId(
      "categories-grid-skeleton",
    ).children;
    expect(skeletonCards).toHaveLength(4);
  });

  it("deve renderizar skeletons com as formas corretas", () => {
    renderCategoriesGridSkeleton();

    const circularSkeletons = screen.getAllByText("", {
      selector: ".MuiSkeleton-circular",
    });
    const textSkeletons = screen.getAllByText("", {
      selector: ".MuiSkeleton-text",
    });

    expect(circularSkeletons).toHaveLength(4);
    expect(textSkeletons).toHaveLength(8);
  });

  it("deve usar o mesmo layout do grid real", () => {
    renderCategoriesGridSkeleton();

    const skeletonGrid = screen.getByTestId("categories-grid-skeleton");

    expect(skeletonGrid).toHaveStyle({
      display: "grid",
    });
  });

  it("deve renderizar cards com a mesma estrutura do componente real", () => {
    renderCategoriesGridSkeleton();

    const skeletonCards = screen.getByTestId(
      "categories-grid-skeleton",
    ).children;
    expect(skeletonCards).toHaveLength(4);
  });

  it("deve ter animacao pulse nos skeletons", () => {
    renderCategoriesGridSkeleton();

    const pulseSkeletons = screen.getAllByText("", {
      selector: ".MuiSkeleton-pulse",
    });

    expect(pulseSkeletons.length).toBeGreaterThan(0);
  });
});
