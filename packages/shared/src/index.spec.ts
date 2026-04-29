import { clamp, formatSketchTitle } from "./index";

describe("clamp", () => {
  it("keeps values inside the range", () => {
    expect(clamp(8, 0, 10)).toBe(8);
    expect(clamp(-1, 0, 10)).toBe(0);
    expect(clamp(12, 0, 10)).toBe(10);
  });
});

describe("formatSketchTitle", () => {
  it("returns a sketch label", () => {
    expect(formatSketchTitle("Sample")).toBe("Sketch: Sample");
  });
});
