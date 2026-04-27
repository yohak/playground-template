import { createMessage, renderSketch } from "./main";

describe("createMessage", () => {
  it("returns a sketch label", () => {
    expect(createMessage("Sample")).toBe("Sketch: Sample");
  });

  it("renders into a DOM element", () => {
    const root = document.createElement("main");

    renderSketch(root, "Sample");

    expect(root.querySelector("h1")?.textContent).toBe("Sketch: Sample");
  });
});
