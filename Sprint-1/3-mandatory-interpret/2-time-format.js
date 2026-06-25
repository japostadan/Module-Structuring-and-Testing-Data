const movieLength = 8784; // length of movie in seconds

const remainingSeconds = movieLength % 60;
const totalMinutes = (movieLength - remainingSeconds) / 60;

const remainingMinutes = totalMinutes % 60;
const totalHours = (totalMinutes - remainingMinutes) / 60;

const result = `${totalHours}:${remainingMinutes}:${remainingSeconds}`;
console.log(result);

// a) How many variable declarations are there in this program?
// There are 6 variable declarations: movieLength, remainingSeconds, totalMinutes, remainingMinutes, totalHours, result

// b) How many function calls are there?
// There is 1 function call: console.log(result)

// c) Using documentation, explain what the expression movieLength % 60 represents
// The modulo operator gives the remainder, movieLength % 60 calculates the
// leftover in seconds

// d) Interpret line 4, what does the expression assigned to totalMinutes mean?
// (movieLength - remainingSeconds) / 60 subtracts leftover seconds so that the result is divisible by 60,
// then divides by 60 to get the total number of complete minutes in the movie.

// e) What do you think the variable result represents? Can you think of a better name for this variable?
// result represents the movie length formatted as "hours:minutes:seconds".
// A better name could be movieDuration, formattedMovieLength.

// f) Try experimenting with different values of movieLength. Will this code work for all values of movieLength? Explain your answer
// The code works for positive integer seconds. However, single-digit minutes or seconds will not have leading zeros
// (e.g., 0:2:5). Negative values or non-integer seconds may produce unexpected results.
// For better formatting, padding with zeros could be added.
