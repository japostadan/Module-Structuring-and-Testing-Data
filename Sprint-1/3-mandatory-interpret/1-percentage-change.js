let carPrice = "10,000";
let priceAfterOneYear = "8,543";

carPrice = Number(carPrice.replaceAll(",", ""));
priceAfterOneYear = Number(priceAfterOneYear.replaceAll("," ""));

const priceDifference = carPrice - priceAfterOneYear;
const percentageChange = (priceDifference / carPrice) * 100;

console.log(`The percentage change is ${percentageChange}`);

// Read the code and then answer the questions below

// a) How many function calls are there in this file? Write down all the lines where a function call is made
// There are five function calls in this file if fixed


// b) Run the code and identify the line where the error is coming from - why is this error occurring? How can you fix this problem?
// In line 5 the function replaceAll(searchValue,replaceAll) wrong syntax,
// missing the comma;

// c) Identify all the lines that are variable reassignment statements
// Line 3 and 4 reassignment statements

// d) Identify all the lines that are variable declarations
// Lines 1,2,6,7

// e) Describe what the expression Number(carPrice.replaceAll(",","")) is doing - what is the purpose of this expression?
// The expression pass the value of carPrice to the replaceAll method, which
// find the occcurence of "," then replace it with ""(empty char) then calls the
// Number method which convert a string into a number
