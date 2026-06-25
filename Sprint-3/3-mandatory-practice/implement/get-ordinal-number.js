function getOrdinalNumber(n) {
  if (typeof n !== "number" || isNaN(n)) {
    return "Invalid input";
  }

  n = Math.round(n);

  const absoluteValue = Math.abs(n);

  const lastDigit = absoluteValue % 10;
  const lastTwoDigits = absoluteValue % 100;

  if (lastDigit === 1 && lastTwoDigits !== 11) {
    return n + "st";
  }
  if (lastDigit === 2 && lastTwoDigits !== 12) {
    return n + "nd";
  }
  if (lastDigit === 3 && lastTwoDigits !== 13) {
    return n + "rd";
  }

  return n + "th";
}

module.exports = getOrdinalNumber;
