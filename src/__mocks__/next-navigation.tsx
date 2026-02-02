const mockRouter = {
  push: jest.fn(),
  replace: jest.fn(),
  back: jest.fn(),
  forward: jest.fn(),
  refresh: jest.fn(),
  prefetch: jest.fn(),
  pathname: "/sorvetes",
  query: {},
  asPath: "/sorvetes",
  route: "/sorvetes",
};

jest.mock("next/navigation", () => ({
  useRouter: () => mockRouter,
  useParams: () => ({ id: "1" }),
  usePathname: () => "/sorvetes",
  useSearchParams: () => new URLSearchParams(),
}));

export { mockRouter };
