function countChar(stringOfCharacters, findCharacter) {
  let count = 0;
  for (let index = 0; index < stringOfCharacters.length; index++) {
    if (findCharacter === stringOfCharacters[index]) count++;
  }
  return count;
}

module.exports = countChar;
