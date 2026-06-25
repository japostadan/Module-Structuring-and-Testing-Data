// This is the latest solution to the problem from the prep.
// Make sure to do the prep before you do the coursework
// Your task is to write tests for as many different groups of input data or edge cases as you can, and fix any bugs you find.

//function formatAs12HourClock(time) {
//  const hours = Number(time.slice(0, 2));
//  if (hours > 12) {
//    return `${hours - 12}:00 pm`;
//  }
//  return `${time} am`;
//}

function formatAs12HourClock(time) {
  // Extract hours and minutes from the input time
  const hours = Number(time.slice(0, 2));
  const minutes = time.slice(3);

  // Handle edge case for "00:00"
  if (hours === 0) {
    return `12:${minutes} am`;
  }

  // Handle case for "12:00" (noon or midnight)
  if (hours === 12) {
    return `12:${minutes} pm`;
  }

  // If hours are greater than 12, convert to 12-hour format and use "pm"
  if (hours > 12) {
    return `${hours - 12 < 10 ? "0" + (hours - 12) : hours - 12}:${minutes} pm`;
  }

  // For hours less than 12, use "am" (with leading zero for hours < 10)
  return `${hours < 10 ? "0" + hours : hours}:${minutes} am`;
}

module.exports = formatAs12HourClock;
