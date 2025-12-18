// Predict and explain first BEFORE you run any code...

// this function should square any number but instead we're going to get an error

// =============> write your prediction of the error here
// SyntaxError

//function square(3) {
//    return num * num;
//}

// =============> write the error message here
//SyntaxError: Unexpected number

// =============> explain this error message here
// function parameters can't be numbers same as variable name declaration

// Finally, correct the code to fix the problem

// =============> write your new code here

function square(num) {
  const value = Number(num);
  if (isNaN(value)) return "Invalid input";
  const squaredNum = value * value;
  if (!Number.isSafeInteger(squaredNum)) return "Integer Overflow";
  return squaredNum;
}

console.log(square(3));
console.log(square("90000000"));
console.log(square(1e8));
console.log(square("hello"));
console.log(square(94906265));
