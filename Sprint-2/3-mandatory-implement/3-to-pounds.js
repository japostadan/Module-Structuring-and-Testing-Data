// In Sprint-1, there is a program written in interpret/to-pounds.js
// You will need to take this code and turn it into a reusable block of code.
// You will need to declare a function called toPounds with an appropriately named parameter.

// You should call this function a number of times to check it works for different inputs
// assuming the function will revieve the the parameter in a format same as "399p"
// Function to convert pence to pounds
function toPounds(penceString) {
  // Remove the trailing "p"
  const penceStringWithoutTrailingP = penceString.substring(
    0,
    penceString.length - 1
  );

  // Pad the number to ensure it has at least 3 digits
  const paddedPenceNumberString = penceStringWithoutTrailingP.padStart(3, "0");

  // Get the pounds part (everything except the last 2 digits)
  const pounds = paddedPenceNumberString.substring(
    0,
    paddedPenceNumberString.length - 2
  );

  // Get the pence part (the last 2 digits)
  const pence = paddedPenceNumberString
    .substring(paddedPenceNumberString.length - 2)
    .padEnd(2, "0");

  // Return the formatted price as pounds and pence
  return `£${pounds}.${pence}`;
}
// Test the function with different inputs
console.log(toPounds("399p"));
console.log(toPounds("5p"));
console.log(toPounds("100p"));
console.log(toPounds("50p"));
console.log(toPounds("999p"));
console.log(toPounds("123p"));
