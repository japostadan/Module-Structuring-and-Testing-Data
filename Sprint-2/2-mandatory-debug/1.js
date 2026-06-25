// Predict and explain first...
//  =============> write your prediction here
//  the program will run  and return undefined

function sum(a, b) {
  return;
  a + b;
}

console.log(`The sum of 10 and 32 is ${sum(10, 32)}`);

// =============> write your explanation here
// a soon as the function is called it immidaitely return
// and will not reach the a + b line
// Finally, correct the code to fix the problem
//  =============> write your new code here
function sum(a, b) {
  return a + b;
}
