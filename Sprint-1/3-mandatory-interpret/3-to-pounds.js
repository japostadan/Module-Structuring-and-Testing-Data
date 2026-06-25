const penceString = "399p";

const penceStringWithoutTrailingP = penceString.substring(
  0,
  penceString.length - 1
);
// 2. Removes the last character "p" from the string.
//    Uses substring to get everything from index 0 up to (but not including) the last character.
//    Result: "399"

const paddedPenceNumberString = penceStringWithoutTrailingP.padStart(3, "0");
// 3. Ensures the string has at least 3 characters by adding leading zeros if needed.
//    This helps when splitting pounds and pence later.
//    Example: "5" becomes "005", "399" stays "399"

const pounds = paddedPenceNumberString.substring(
  0,
  paddedPenceNumberString.length - 2
);
// 4. Extracts everything except the last 2 characters to get the pounds part.
//    Example: "399" → "3" pounds

const pence = paddedPenceNumberString
  .substring(paddedPenceNumberString.length - 2)
  .padEnd(2, "0");
// 5. Takes the last 2 characters as pence and ensures it always has 2 digits using padEnd.
//    Example: "399" → "99" pence, "5" → "50" pence

console.log(`£${pounds}.${pence}`);
// 6. Combines pounds and pence into a formatted string like "£3.99" and prints it.

// This program takes a string representing a price in pence
// The program then builds up a string representing the price in pounds
// You need to do a step-by-step breakdown of each line in this program
