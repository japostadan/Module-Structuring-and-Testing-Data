function isProperFraction(numerator, denominator) {
  if (
    typeof numerator !== "number" ||
    typeof denominator !== "number" ||
    isNaN(numerator) ||
    isNaN(denominator)
  ) {
    return false;
  }

  // Check if denominator is 0 (division by zero is undefined)
  if (denominator === 0) {
    return false; // Division by zero is not allowed
  }

  // If numerator is 0, it's a proper fraction (since 0 < any non-zero denominator)
  if (numerator === 0) {
    return true;
  }

  // Handle floating-point precision issues: rounding to a specific decimal place
  const roundedNumerator = Math.round(numerator * 1e6) / 1e6;
  const roundedDenominator = Math.round(denominator * 1e6) / 1e6;

  // If numerator is less than denominator, it's a proper fraction
  if (Math.abs(roundedNumerator) < Math.abs(roundedDenominator)) {
    return true;
  }

  return false;
}

module.exports = isProperFraction;
