const isProperFraction = require("./2-is-proper-fraction");

test("should return true for a proper fraction", () => {
  expect(isProperFraction(2, 3)).toEqual(true);
});

test("should return false for a improper fraction", () => {
  expect(isProperFraction(10, 4)).toEqual(false);
});

test("should return true for a negative proper fraction", () => {
  expect(isProperFraction(-2, -4)).toEqual(true);
});

test("should return false for a fraction where numerator equals denominator", () => {
  expect(isProperFraction(4, 4)).toEqual(false);
});

test("should return true for a fraction where the numerator is 0", () => {
  expect(isProperFraction(0, 2)).toEqual(true);
});

test("should return false for a fraction where denominator is 0", () => {
  expect(isProperFraction(5, 0)).toEqual(false);
});

test("should return false for invalid input", () => {
  expect(isProperFraction("hello", 2)).toEqual(false);
  expect(isProperFraction(null, 2)).toEqual(false);
  expect(isProperFraction(2, undefined)).toEqual(false);
  expect(isProperFraction(NaN, 2)).toEqual(false);
});

test("should return true for a proper fraction with very large numbers", () => {
  expect(isProperFraction(1, Number.MAX_VALUE + 1)).toEqual(true);
  expect(isProperFraction(Number.MIN_VALUE - 1, Number.MAX_VALUE + 1)).toEqual(
    true
  );
});

test("should return false for an improper fraction with very large numbers", () => {
  expect(isProperFraction(Number.MAX_VALUE, 1)).toEqual(false);
});

test("should handle floating-point precision correctly", () => {
  expect(isProperFraction(0.1 + 0.1, 0.3)).toEqual(true);
});
