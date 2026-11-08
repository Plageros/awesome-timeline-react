import { releaseLost } from "../src/hooks/use-canvas-interactions";

describe("a press whose release never arrived", () => {
  it("is over once the mouse moves with no button held", () => {
    expect(releaseLost({ pointerType: "mouse", buttons: 0 })).toBe(true);
  });

  it("goes on while the button is still held", () => {
    expect(releaseLost({ pointerType: "mouse", buttons: 1 })).toBe(false);
  });

  it("is judged for a mouse only", () => {
    expect(releaseLost({ pointerType: "touch", buttons: 0 })).toBe(false);
    expect(releaseLost({ pointerType: "pen", buttons: 0 })).toBe(false);
  });
});
