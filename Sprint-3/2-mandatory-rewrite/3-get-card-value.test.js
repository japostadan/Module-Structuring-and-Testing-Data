const getCardValue = require("./3-get-card-value");

test("should return 11 for Ace of Spades", () => {
  const aceofSpades = getCardValue("A♠");
  expect(aceofSpades).toEqual(11);
});

// Case 2: Handle Number Cards (2-10):
test("Number cards return correct value", () => {
  expect(getCardValue("5♥")).toBe(5);
  expect(getCardValue("9♦")).toBe(9);
});

test("Ten card returns 10", () => {
  expect(getCardValue("10♣")).toBe(10);
});

// Case 3: Handle Face Cards (J, Q, K):
test("Face cards return 10", () => {
  expect(getCardValue("J♠")).toBe(10);
  expect(getCardValue("Q♥")).toBe(10);
  expect(getCardValue("K♦")).toBe(10);
});

// Case 4: Handle Ace (A):
test("should return 11 for Aces", () => {
  expect(getCardValue("A♠")).toEqual(11);
  expect(getCardValue("A♥")).toEqual(11);
  expect(getCardValue("A♦")).toEqual(11);
});

// Case 5: Handle Invalid Cards:
test("Invalid cards throw error", () => {
  expect(() => getCardValue("1♠")).toThrow("Invalid card rank");
  expect(() => getCardValue("11♦")).toThrow("Invalid card rank");
  expect(() => getCardValue("Z♣")).toThrow("Invalid card rank");
});
