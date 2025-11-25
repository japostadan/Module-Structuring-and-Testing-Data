// Currently trying to print the string "I was born in Bolton" but it isn't working...
// what's the error ?
// Scope; The program are excuted top to bottom; therefore console.log doesnt know the
// the value for cityOfBirth. But there are instaces that it doesnt matter where
// in the code the declaration happens.and also hoisting can happen

console.log(`I was born in ${cityOfBirth}`);
const cityOfBirth = "Bolton";
