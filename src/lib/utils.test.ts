import { describe, expect, it } from "vitest";
import { cn } from "./utils";

describe("cn", () => {
  it("merges conditional class names", () => {
    const isHidden = false;
    expect(cn("px-2", "py-2", isHidden && "hidden")).toBe("px-2 py-2");
  });

  it("dedupes conflicting Tailwind utilities (last wins)", () => {
    expect(cn("px-2", "px-4")).toBe("px-4");
  });

  it("handles arrays and undefined", () => {
    expect(cn(["text-sm", undefined], "font-medium")).toBe("text-sm font-medium");
  });
});
