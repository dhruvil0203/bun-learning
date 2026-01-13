/**
 * Simple Tests
 * Run: bun test
 */

import { describe, test, expect } from "bun:test";

describe("Utility Tests", () => {
  test("UUID generation", () => {
    const uuid = Bun.randomUUIDv7();
    expect(typeof uuid).toBe("string");
    expect(uuid.length).toBeGreaterThan(0);
  });

  test("Deep equality check", () => {
    const obj1 = { name: "DK", age: 25 };
    const obj2 = { name: "DK", age: 25 };
    const obj3 = { name: "DK" };

    expect(Bun.deepEquals(obj1, obj2)).toBe(true);
    expect(Bun.deepEquals(obj1, obj3)).toBe(false);
  });

  test("Color conversion", () => {
    const whiteHex = Bun.color("white", "hex");
    expect(whiteHex).toBe("#ffffff");
  });

  test("Basic math", () => {
    expect(2 + 2).toBe(4);
    expect(10 - 5).toBe(5);
  });
});
