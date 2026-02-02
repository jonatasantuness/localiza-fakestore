import { render, screen } from "@testing-library/react";
import { NavigationLoader } from "../../../../components/ui/NavigationLoader";
import { usePathname } from "next/navigation";

// Mock do Next.js
jest.mock("next/navigation", () => ({
  usePathname: jest.fn(),
}));

const mockUsePathname = usePathname as jest.MockedFunction<typeof usePathname>;

// Mock do PageLoading
jest.mock("../../../../components/ui/PageLoading", () => ({
  PageLoading: () => <div data-testid="page-loading">Loading...</div>,
}));

describe("NavigationLoader", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockUsePathname.mockReturnValue("/");
    // Limpar window.startNavigationLoading
    delete (window as Window & { startNavigationLoading?: () => void })
      .startNavigationLoading;
  });

  it("deve renderizar sem loading inicialmente", () => {
    render(<NavigationLoader />);

    expect(screen.queryByTestId("page-loading")).not.toBeInTheDocument();
  });

  it("deve adicionar função startNavigationLoading ao window", () => {
    render(<NavigationLoader />);

    expect(window.startNavigationLoading).toBeDefined();
    expect(typeof window.startNavigationLoading).toBe("function");
  });

  it("deve limpar função do window ao desmontar", () => {
    const { unmount } = render(<NavigationLoader />);

    expect(window.startNavigationLoading).toBeDefined();

    unmount();

    expect(window.startNavigationLoading).toBeUndefined();
  });
});
