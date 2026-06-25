const minimum = 1;
const maximum = 100;

const num = Math.floor(Math.random() * (maximum - minimum + 1)) + minimum;
console.log(num);

// In this exercise, you will need to work out what num represents?
// num will serve as the container for the a random result between 1 - 100

// Try breaking down the expression and using documentation to explain what it means
// The expression will subtitute and evaluate the value of maximum - minimum then
// add 1 then call the function Math.random() * the result will be a random
// floating value between minimum and maximum inclusive then call the function
// Math.floor() this will round down the floating value into an into an integer
// then add add the value of minimum and then assign the result into the
// variable num;

// It will help to think about the order in which expressions are evaluated
// Javascript follow a rule to which expression is evaluated first
// () – parentheses
//Function calls – Math.random()
//Member access – obj.x, arr[i]
//Unary – !a, -a, +a
//Multiplication / Division – *, /, %
//Addition / Subtraction – +, -
//Comparisons – <, >, <=, >=
//Equality – ===, !==
//Logical AND – &&
//Logical OR – ||
//Assignment – =, +=, -=, etc.

// Try logging the value of num and running the program several times to build an idea of what the program is doing
