import { toggled } from "../src/hooks/use-canvas-interactions";

describe("Shift+click toggling", () => {
  it("adds an event that is not selected, keeping the rest", () => {
    expect(toggled(["a1", "b1"], ["c1"])).toEqual(["a1", "b1", "c1"]);
  });

  it("takes out an event that is selected", () => {
    expect(toggled(["a1", "b1", "c1"], ["b1"])).toEqual(["a1", "c1"]);
  });

  it("adds a whole group when any of it is missing, without duplicates", () => {
    expect(toggled(["a1", "c1"], ["a1", "a2", "a3"])).toEqual(["a1", "c1", "a2", "a3"]);
  });

  it("takes out a whole group when all of it is selected", () => {
    expect(toggled(["a1", "a2", "a3", "c1"], ["a1", "a2", "a3"])).toEqual(["c1"]);
  });
});
