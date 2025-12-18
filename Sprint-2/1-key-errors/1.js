// Predict and explain first...

// Why will an error occur when this program runs?
// =============> write your prediction here
// It will return an error
// The function is trying to redeclare the parameter

// Try playing computer with the example to work out what is going on

//function convertToPercentage(decimalNumber) {
//  const decimalNumber = 0.5;
//  const percentage = `${decimalNumber * 100}%`;
//
//  return percentage;
//}

//console.log(decimalNumber);

// =============> write your explanation here

// Finally, correct the code to fix the problem
// =============> write your new code here
//
function convertToPercentage(decimalNumber) {
  const isValidNumber = Number(decimalNumber);

  if (isNaN(isValidNumber)) return "Invalid input";
  const convertedNumber = `${isValidNumber * 100}%`;

  return convertedNumber;
}

console.log(convertToPercentage(0.1));
console.log(convertToPercentage(-0.1));
console.log(convertToPercentage(null));
console.log(convertToPercentage("1.2"));
