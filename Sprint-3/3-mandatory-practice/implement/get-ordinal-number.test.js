const getOrdinalNUmber = require("./get-ordinal-number");
// In this week's prep, we started implementing getOrdinalNUmber

// continue testing and implementing getOrdinalNUmber for additional cases
// Write your tests using Jest - remember to run your tests often for continual feedback

// Case 1: Identify the ordinal number for 1
// When the number is 1,
// Then the function should return "1st"

describe("getOrdinalNUmberNumber", () => {
  // Valid Inputs (Positive Numbers)
  it("should return the correct ordinal for positive numbers", () => {
    expect(getOrdinalNUmber(1)).toBe("1st");
    expect(getOrdinalNUmber(2)).toBe("2nd");
    expect(getOrdinalNUmber(3)).toBe("3rd");
    expect(getOrdinalNUmber(21)).toBe("21st");
    expect(getOrdinalNUmber(22)).toBe("22nd");
    expect(getOrdinalNUmber(23)).toBe("23rd");
    expect(getOrdinalNUmber(100)).toBe("100th");
    expect(getOrdinalNUmber(111)).toBe("111th");
  });

  // Negative Numbers
  it("should return the correct ordinal for negative numbers", () => {
    expect(getOrdinalNUmber(-1)).toBe("-1st");
    expect(getOrdinalNUmber(-2)).toBe("-2nd");
    expect(getOrdinalNUmber(-3)).toBe("-3rd");
    expect(getOrdinalNUmber(-21)).toBe("-21st");
  });

  // Floating-point Numbers (rounding)
  it("should return the correct ordinal for floating-point numbers (rounded)", () => {
    expect(getOrdinalNUmber(1.5)).toBe("2nd");
    expect(getOrdinalNUmber(2.2)).toBe("2nd");
    expect(getOrdinalNUmber(3.7)).toBe("4th");
    expect(getOrdinalNUmber(11.1)).toBe("11th");
  });

  // Invalid Inputs
  it('should return "Invalid input" for invalid inputs', () => {
    expect(getOrdinalNUmber("abc")).toBe("Invalid input");
    expect(getOrdinalNUmber(null)).toBe("Invalid input");
    expect(getOrdinalNUmber(undefined)).toBe("Invalid input");
    expect(getOrdinalNUmber(NaN)).toBe("Invalid input");
  });

  // Edge Cases (Large Numbers)
  it("should return the correct ordinal for very large numbers", () => {
    expect(getOrdinalNUmber(1000000)).toBe("1000000th");
    expect(getOrdinalNUmber(99999999)).toBe("99999999th");
  });
});
