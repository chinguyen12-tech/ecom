import { formatVND } from "./format";

// Intl.NumberFormat("vi-VN") separates the amount from the ₫ symbol with a
// NO-BREAK SPACE (U+00A0), not a regular space (U+0020) — invisible in a
// terminal/diff, but a silent failure trap for naive `=== "550.000 ₫"` checks
// anywhere else in the codebase. Spelling it as   (rather than pasting the
// invisible character itself) keeps the gotcha visible in the source.
const NBSP = "\u00A0";

describe("formatVND — happy path", () => {
  it("formats a typical product price", () => {
    expect(formatVND(550000)).toBe(`550.000${NBSP}₫`);
  });

  it("formats a large price with multiple thousands separators", () => {
    expect(formatVND(15000000)).toBe(`15.000.000${NBSP}₫`);
  });

  it("formats zero", () => {
    expect(formatVND(0)).toBe(`0${NBSP}₫`);
  });

  it("formats a small single-digit amount", () => {
    expect(formatVND(1)).toBe(`1${NBSP}₫`);
  });

  it("is deterministic across repeated calls with the same input", () => {
    expect(formatVND(1290000)).toBe(formatVND(1290000));
  });
});

describe("formatVND — separator character (regression guard)", () => {
  it("uses a non-breaking space (U+00A0) before the currency symbol, not a regular space", () => {
    const result = formatVND(1000);
    expect(result).toContain(NBSP);
    expect(result).not.toContain(" ₫"); // a literal regular-space + symbol would indicate a locale/ICU regression
  });

  it("uses a plain ASCII hyphen-minus for negative amounts, not a Unicode minus sign", () => {
    expect(formatVND(-1000).startsWith("-")).toBe(true);
  });
});

describe("formatVND — negative numbers", () => {
  it("formats a negative amount with a minus sign", () => {
    expect(formatVND(-50000)).toBe(`-50.000${NBSP}₫`);
  });

  it("normalizes negative-zero to a clean positive zero", () => {
    expect(formatVND(-0)).toBe(`0${NBSP}₫`);
    expect(formatVND(-0.4)).toBe(`0${NBSP}₫`);
  });
});

describe("formatVND — fractional input (VND has no minor unit)", () => {
  it("rounds a fractional value up at the .5 boundary", () => {
    expect(formatVND(550000.5)).toBe(`550.001${NBSP}₫`);
  });

  it("rounds a fractional value down below the .5 boundary", () => {
    expect(formatVND(550000.4)).toBe(`550.000${NBSP}₫`);
  });

  it("rounds a negative fractional value using standard rounding", () => {
    expect(formatVND(-1250.5)).toBe(`-1.250${NBSP}₫`);
  });
});

describe("formatVND — extreme magnitudes", () => {
  it("formats Number.MAX_SAFE_INTEGER without throwing", () => {
    expect(formatVND(Number.MAX_SAFE_INTEGER)).toBe(`9.007.199.254.740.991${NBSP}₫`);
  });

  it("formats numbers beyond MAX_SAFE_INTEGER without throwing", () => {
    expect(() => formatVND(1e21)).not.toThrow();
  });

  it("formats the smallest positive finite double without throwing", () => {
    expect(() => formatVND(Number.MIN_VALUE)).not.toThrow();
  });
});

describe("formatVND — invalid input rejection", () => {
  it.each([
    ["null", null],
    ["undefined", undefined],
    ["NaN", NaN],
    ["Infinity", Infinity],
    ["-Infinity", -Infinity],
    ["a numeric string", "550000"],
    ["a non-numeric string", "abc"],
    ["an empty string", ""],
    ["true", true],
    ["false", false],
    ["an array", [42]],
    ["an empty array", []],
    ["a plain object", {}],
    ["a function", () => 550000],
  ])("throws a TypeError for %s", (_label, value) => {
    // @ts-expect-error intentionally passing invalid input to verify the runtime guard
    expect(() => formatVND(value)).toThrow(TypeError);
  });

  it("includes the offending value's type in the error message", () => {
    // @ts-expect-error intentionally passing invalid input to verify the runtime guard
    expect(() => formatVND(undefined)).toThrow(/undefined/);
    // @ts-expect-error intentionally passing invalid input to verify the runtime guard
    expect(() => formatVND("abc")).toThrow(/string/);
  });

  it("does not swallow the error or return a placeholder string", () => {
    // @ts-expect-error intentionally passing invalid input to verify the runtime guard
    expect(() => formatVND(null)).toThrow();
  });
});
