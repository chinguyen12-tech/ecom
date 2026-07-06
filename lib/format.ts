// Reused across calls: constructing Intl.NumberFormat is expensive (~70x slower
// per call when re-created on every invocation, measured via benchmark), and this
// formatter is invoked on every render of every price in the app.
const vndFormatter = new Intl.NumberFormat("vi-VN", {
  style: "currency",
  currency: "VND",
});

/**
 * Formats a numeric amount as Vietnamese Dong, e.g. `formatVND(550000)` -> "550.000 ₫".
 *
 * VND has no minor unit, so fractional input is rounded to the nearest dong.
 *
 * Throws a TypeError for any value that isn't a finite number (NaN, +/-Infinity,
 * null, undefined, or any non-number type) instead of silently rendering
 * "NaN ₫" / "∞ ₫" to the customer. Callers that can't guarantee a finite number
 * (e.g. unvalidated data) should validate before calling, or wrap the render in
 * an error boundary — this function intentionally fails loudly rather than
 * masking bad upstream data.
 */
export function formatVND(price: number): string {
  if (!Number.isFinite(price)) {
    throw new TypeError(
      `formatVND: expected a finite number, received ${typeof price} (${JSON.stringify(price)})`
    );
  }

  // Math.round(-0.4) === -0, which Intl would render as "-0 ₫"; `|| 0` normalizes
  // any zero result (including -0) to a clean positive zero.
  const wholeDong = Math.round(price) || 0;

  return vndFormatter.format(wholeDong);
}
