// Predict and explain first...
//  =============> write your prediction here
//  It will return an error.

// call the function capitalise with a string input
// interpret the error message and figure out why an error is occurring

//function capitalise(str) {
//  let str = `${str[0].toUpperCase()}${str.slice(1)}`;
//  return str;
//}

//SyntaxError: Identifier 'str' has already been declared
//
// =============> write your explanation here
// The error is a SyntaxError, trying to redeclare the "str" variable
// =============> write your new code here

function capitalise(str) {
  if (typeof str !== "string" || str.length === 0) {
    return str;
  }

  let foundFirstLetter = false;

  return str
    .split("") // convert string to array of characters
    .map((char) => {
      if (!foundFirstLetter && char !== " ") {
        foundFirstLetter = true; // first non-space character found
        return char.toUpperCase(); // capitalize it
      }
      return char; // leave other characters as-is
    })
    .join(""); // convert back to string
}
console.log(capitalise("hello world")); // "Hello world"
console.log(capitalise("   leading space")); // "   Leading space"
console.log(capitalise("")); // ""
console.log(capitalise("   ")); // "   "
console.log(capitalise(123)); // 123
console.log(capitalise("a")); // "A"
console.log(capitalise(" A")); // " A"
