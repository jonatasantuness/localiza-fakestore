import { theme } from "@/lib/theme";

describe("Tema MUI", () => {
  it("possui cores primárias definidas", () => {
    expect(theme.palette.primary.main).toBe("#ff9f3e");
  });

  it("possui tipografia configurada", () => {
    expect(theme.typography.fontFamily).toContain("Inter");
  });

  it("possui breakpoints definidos", () => {
    expect(theme.breakpoints.values.xs).toBe(0);
    expect(theme.breakpoints.values.sm).toBe(600);
    expect(theme.breakpoints.values.md).toBe(900);
  });
});
