//const cardNumber = 4533787178994213;
//console.log(cardNumber);
//const last4Digits = cardNumber.slice(-4);
//console.log(last4Digits);
//
// The last4Digits variable should store the last 4 digits of cardNumber
// However, the code isn't working
// Before running the code, make and explain a prediction about why the code won't work
// slice function does not accept integer values but array of integers are
// accepted

// Then run the code and see what error it gives.
//const last4Digits = cardNumber.slice(-4);
//
//TypeError: cardNumber.slice is not a function
//    at Object.<anonymous> (/Users/eye/Dev/MCB/Module-Structuring-and-Testing-Data/Sprint-1/2-mandatory-errors/3.js:2:32)
//    at Module._compile (node:internal/modules/cjs/loader:1760:14)
//    at Object..js (node:internal/modules/cjs/loader:1893:10)
//    at Module.load (node:internal/modules/cjs/loader:1480:32)
//    at Module._load (node:internal/modules/cjs/loader:1299:12)
//    at TracingChannel.traceSync (node:diagnostics_channel:328:14)
//    at wrapModuleLoad (node:internal/modules/cjs/loader:244:24)
//    at Module.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:154:5)
//    at node:internal/main/run_main_module:33:47
//
//Node.js v24.10.0

// Consider: Why does it give this error? Is this what I predicted? If not, what's different?
// Because of TypeError; slice method does not accect int data types
// Then try updating the expression last4Digits is assigned to, in order to get the correct value
const cardNumber = 4533787178994213;
const last4Digits = cardNumber.toString().slice(-4);
console.log(
  `The last four digits is of the card ${cardNumber} is:\n${last4Digits}`
);
