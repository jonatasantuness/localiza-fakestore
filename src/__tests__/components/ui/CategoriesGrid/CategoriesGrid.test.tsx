import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { useRouter } from "next/navigation";
import { CategoriesGrid } from "@/components/ui/CategoriesGrid";
import { TestQueryProvider } from "@/__tests__/utils/test-query-provider";
import { TestThemeProvider } from "@/__tests__/utils/test-theme-provider";
import { getCategoriesWithIcons } from "@/components/ui/CategoriesGrid/data";

jest.mock("next/navigation", () => ({
  useRouter: jest.fn(),
}));

jest.mock("@/components/ui/CategoriesGrid/data", () => ({
  getCategoriesWithIcons: jest.fn(),
}));

const mockRouter = {
  push: jest.fn(),
  prefetch: jest.fn(),
};

const mockCategories = [
  {
    name: "electronics",
    displayName: "Eletronicos",
    icon: () => <div data-testid="electronics-icon">Icon</div>,
    description: "Tecnologia e gadgets modernos",
  },
  {
    name: "jewelery",
    displayName: "Joias",
    icon: () => <div data-testid="jewelery-icon">Icon</div>,
    description: "Acessorios elegantes e sofisticados",
  },
];

const renderCategoriesGrid = () => {
  return render(
    <TestThemeProvider>
      <TestQueryProvider>
        <CategoriesGrid />
      </TestQueryProvider>
    </TestThemeProvider>,
  );
};

describe("CategoriesGrid", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (useRouter as jest.Mock).mockReturnValue(mockRouter);
    (getCategoriesWithIcons as jest.Mock).mockResolvedValue(mockCategories);
  });

  it("deve renderizar o skeleton durante o carregamento", () => {
    renderCategoriesGrid();

    expect(screen.getByTestId("categories-grid-skeleton")).toBeInTheDocument();
  });

  it("deve renderizar o grid de categorias apos o carregamento", async () => {
    renderCategoriesGrid();

    await waitFor(() => {
      expect(screen.getByTestId("categories-grid")).toBeInTheDocument();
    });
  });

  it("deve renderizar todos os cards de categoria", async () => {
    renderCategoriesGrid();

    await waitFor(() => {
      expect(screen.getByTestId("category-card-0")).toBeInTheDocument();
      expect(screen.getByTestId("category-card-1")).toBeInTheDocument();
    });
  });

  it("deve exibir os nomes e descricoes das categorias", async () => {
    renderCategoriesGrid();

    await waitFor(() => {
      expect(screen.getByText("Eletronicos")).toBeInTheDocument();
      expect(
        screen.getByText("Tecnologia e gadgets modernos"),
      ).toBeInTheDocument();
      expect(screen.getByText("Joias")).toBeInTheDocument();
      expect(
        screen.getByText("Acessorios elegantes e sofisticados"),
      ).toBeInTheDocument();
    });
  });

  it("deve renderizar os icones das categorias", async () => {
    renderCategoriesGrid();

    await waitFor(() => {
      expect(screen.getByTestId("electronics-icon")).toBeInTheDocument();
      expect(screen.getByTestId("jewelery-icon")).toBeInTheDocument();
    });
  });

  it("deve ter atributos de acessibilidade corretos", async () => {
    renderCategoriesGrid();

    await waitFor(() => {
      const grid = screen.getByTestId("categories-grid");
      expect(grid).toHaveAttribute("aria-labelledby", "categories-heading");

      const firstCard = screen.getByTestId("category-card-0");
      expect(firstCard).toHaveAttribute("role", "button");
      expect(firstCard).toHaveAttribute("tabIndex", "0");
      expect(firstCard).toHaveAttribute(
        "aria-label",
        "Explorar categoria Eletronicos",
      );
    });
  });

  it("deve navegar ao clicar em um card", async () => {
    renderCategoriesGrid();

    await waitFor(() => {
      const firstCard = screen.getByTestId("category-card-0");
      fireEvent.click(firstCard);

      expect(mockRouter.prefetch).toHaveBeenCalledWith(
        "/sorvetes?category=electronics",
      );
      expect(mockRouter.push).toHaveBeenCalledWith(
        "/sorvetes?category=electronics",
      );
    });
  });

  it("deve navegar ao pressionar Enter em um card", async () => {
    renderCategoriesGrid();

    await waitFor(() => {
      const firstCard = screen.getByTestId("category-card-0");
      fireEvent.keyDown(firstCard, { key: "Enter" });

      expect(mockRouter.prefetch).toHaveBeenCalledWith(
        "/sorvetes?category=electronics",
      );
      expect(mockRouter.push).toHaveBeenCalledWith(
        "/sorvetes?category=electronics",
      );
    });
  });

  it("deve exibir PageLoading durante a navegacao", async () => {
    renderCategoriesGrid();

    await waitFor(() => {
      const firstCard = screen.getByTestId("category-card-0");
      fireEvent.click(firstCard);

      expect(screen.getByTestId("page-loading")).toBeInTheDocument();
    });
  });

  it("deve codificar corretamente a URL da categoria", async () => {
    const categoriesWithSpecialChars = [
      {
        name: "men's clothing",
        displayName: "Roupas Masculinas",
        icon: () => <div>Icon</div>,
        description: "Moda masculina",
      },
    ];

    (getCategoriesWithIcons as jest.Mock).mockResolvedValue(
      categoriesWithSpecialChars,
    );

    renderCategoriesGrid();

    await waitFor(() => {
      const card = screen.getByTestId("category-card-0");
      fireEvent.click(card);

      expect(mockRouter.push).toHaveBeenCalledWith(
        "/sorvetes?category=men's%20clothing",
      );
    });
  });
});
