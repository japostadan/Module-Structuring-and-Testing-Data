function getCardValue(card) {
  if (typeof card !== "string") throw new Error("Invalid card rank");

  const rank = card.slice(0, -1).toUpperCase();

  const cardValues = {
    A: 11,
    K: 10,
    Q: 10,
    J: 10,
    10: 10,
  };

  if (cardValues[rank] !== undefined) return cardValues[rank];

  const numRank = Number(rank);
  if (numRank >= 2 && numRank <= 9) return numRank;

  throw new Error("Invalid card rank");
}
module.exports = getCardValue;

