function repeat(str, count) {
  let repeatedStr = "";
  if (count < 0)
    throw new Error("The string connot be repeated: Invalid count");
  for (let i = 0; i < count; i++) {
    repeatedStr += str;
  }
  return repeatedStr;
}

module.exports = repeat;
