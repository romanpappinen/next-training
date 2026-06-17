import { formatName } from "@/lib/formatName";

describe("formatName", () => {
  it("capitalizes the first letter of each word", () => {
    expect(formatName("roman pappinen")).toBe("Roman Pappinen");
  });

  it("handles already capitalized names", () => {
    expect(formatName("Roman Pappinen")).toBe("Roman Pappinen");
  });

  it("handles all-uppercase input", () => {
    expect(formatName("ROMAN PAPPINEN")).toBe("Roman Pappinen");
  });

  it("returns empty string for empty input", () => {
    expect(formatName("")).toBe("");
  });

  it("handles single word", () => {
    expect(formatName("roman")).toBe("Roman");
  });

  it("trims extra whitespace", () => {
    expect(formatName("  roman  ")).toBe("Roman");
  });
});
