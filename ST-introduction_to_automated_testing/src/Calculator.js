export function divide(a, b) {
  if (typeof a !== "number" || typeof b !== "number") {
    throw new TypeError("both arguments must be numbers");
  }

  if (Number.isNaN(a) || Number.isNaN(b)) {
    throw new TypeError("arguments cannot be NaN");
  }

  if (b === 0) {
    throw new RangeError("division by zero is not allowed");
  }

  return a / b;
}
