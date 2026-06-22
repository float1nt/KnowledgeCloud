import { describe, expect, it } from "vitest";
import { selectActiveHeading } from "./tocNavigation";

describe("selectActiveHeading", () => {
  it("selects the last heading above the reading threshold", () => {
    const headings = [
      { id: "intro", top: 40 },
      { id: "method", top: 420 },
      { id: "result", top: 820 }
    ];

    expect(selectActiveHeading(headings, 0, 120)).toBe("intro");
    expect(selectActiveHeading(headings, 360, 120)).toBe("method");
    expect(selectActiveHeading(headings, 900, 120)).toBe("result");
  });
});
