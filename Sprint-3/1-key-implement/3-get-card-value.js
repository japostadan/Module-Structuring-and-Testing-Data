// This problem involves playing cards: https://en.wikipedia.org/wiki/Standard_52-card_deck

// You will need to implement a function getCardValue
// the function takes a single parameter, a string representing a playing card
// the function should return the numerical value of the card
// the first test and first case is written for you
// complete the rest of the tests and cases
// write one test at a time, and make it pass, build your solution up methodically
// just make one change at a time -- don't rush -- programmers are deep and careful thinkers
function getCardValue(card) {
  if (typeof card !== "string") throw new Error("Invaid card rank");
  const cardOfTen = 10;
  const rank = card.slice(0, -1);
  if (rank === "A") return 11;
  if (rank === "10") return cardOfTen;
  if (rank >= 2 && rank <= 9) return parseInt(rank);
  if (rank === "J" || rank === "Q" || rank === "K") return cardOfTen;
  else throw new Error("Invalid card rank");
}

// You need to write assertions for your function to check it works in different cases
// we're going to use this helper function to make our assertions easier to read
// if the actual output matches the target output, the test will pass
function assertEquals(actualOutput, targetOutput) {
  console.assert(
    actualOutput === targetOutput,
    `Expected ${actualOutput} to equal ${targetOutput}`
  );
}
// Acceptance criteria:

// Given a card string in the format "A♠" (representing a card in blackjack - the last character will always be an emoji for a suit, and all characters before will be a number 2-10, or one letter of J, Q, K, A),
// When the function getCardValue is called with this card string as input,
// Then it should return the numerical card value
// Handle Number Cards (2-10):
// Given a card with a rank between "2" and "9",
// When the function is called with such a card,
// Then it should return the numeric value corresponding to the rank (e.g., "5" should return 5).
// ====> write your test here, and then add a line to pass the test in the function above

// Handle Face Cards (J, Q, K):
// Given a card with a rank of "10," "J," "Q," or "K",
// When the function is called with such a card,
// Then it should return the value 10, as these cards are worth 10 points each in blackjack.
// Handle Ace (A):
// Given a card with a rank of "A",
// When the function is called with an Ace,
// Then it should, by default, assume the Ace is worth 11 points, which is a common rule in blackjack.

// Handle Invalid Cards:
// Given a card with an invalid rank (neither a number nor a recognized face card),
// When the function is called with such a card,
// Then it should throw an error indicating "Invalid card rank."
// Test for Invalid Card
// TEST CASES:
// Test for ace
const aceofSpades = getCardValue("A♠");
assertEquals(aceofSpades, 11);

// Test for "5" card
const fiveofHearts = getCardValue("5♥");
assertEquals(fiveofHearts, 5);

//Test for "10" card:
const tenofClubs = getCardValue("10♣");
assertEquals(tenofClubs, 10);

//Test for Face Cards (J, Q, K)
let rankTen = getCardValue("J♥");
rankTen = getCardValue("Q♥");
assertEquals(rankTen, 10);
rankTen = getCardValue("K♠");
assertEquals(rankTen, 10);

//Test for Invalid Card
try {
  const invalidCard = getCardValue("Z♠");
  assertEquals(invalidCard, "Invalid card type");
} catch (e) {
  console.log(`Invalid card rank was passed. Error: ${e.message}`);
}

// Test for invalid input type
try {
  const invalidType = getCardValue(undefined);
  assertEquals(invalidType, "Invalid input type");
} catch (e) {
  console.log(`Invalid input type was passed. Error: ${e.message}`);
}
