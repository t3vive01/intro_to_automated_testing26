import { divide } from "../src/Calculator.js";

describe("divide", () => {
  it("divides two positive numbers", () => {
    expect(divide(6, 3)).toBe(2);
  });

  it("throws when inputs are not numbers", () => {
    expect(() => divide("2", 3)).toThrow("both arguments must be numbers");
  });

  it("throws when inputs are NaN", () => {
    expect(() => divide(NaN, 3)).toThrow("arguments cannot be NaN");
  });

  it("throws when dividing by zero", () => {
    expect(() => divide(2, 0)).toThrow("division by zero is not allowed");
  });

  it("throws when divisor is NaN", () => {
    expect(() => divide(1, NaN)).toThrow("arguments cannot be NaN");
  });
});
