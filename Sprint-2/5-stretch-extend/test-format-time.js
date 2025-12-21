// testFormatAs12HourClock.js
const assert = require("assert");
const formatAs12HourClock = require("./format-time.js");

function testFormatAs12HourClock() {
  // Valid inputs and expected outputs
  const testCases = [
    { input: "08:00", expected: "08:00 am" }, // Standard AM case
    { input: "23:00", expected: "11:00 pm" }, // PM case, after 12
    { input: "12:00", expected: "12:00 pm" }, // Noon
    { input: "00:00", expected: "12:00 am" }, // Midnight
    { input: "01:00", expected: "01:00 am" }, // Single digit hour with AM
    { input: "12:01", expected: "12:01 pm" }, // 12:01 pm case
    { input: "13:45", expected: "01:45 pm" }, // 1:45 pm case
    { input: "18:30", expected: "06:30 pm" }, // 6:30 pm case
    { input: "02:59", expected: "02:59 am" }, // AM time close to 03:00
    { input: "11:15", expected: "11:15 am" }, // AM case near noon
    { input: "00:00", expected: "12:00 am" }, // Midnight with minutes
  ];

  // Loop through test cases and check if the function returns the correct output
  testCases.forEach(({ input, expected }) => {
    const result = formatAs12HourClock(input);
    assert.strictEqual(
      result,
      expected,
      `For input ${input}, expected ${expected}, but got ${result}`
    );
  });

  console.log("All tests passed!");
}

testFormatAs12HourClock();
