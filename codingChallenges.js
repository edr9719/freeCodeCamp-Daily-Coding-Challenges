/* 
    ___________________________

    Vowel Balance: My Solution
    ___________________________
*/

function isBalanced(s) {
  const vowels = ['a', 'e', 'i', 'o', 'u'];

  const formatString = (str) => {
    const middleChar = Math.floor(str.length / 2);
    const result = str.slice(0, middleChar) + str.slice(middleChar + 1);
    return result.toLowerCase();
  };

  s = s.length % 2 !== 0 ? formatString(s) : s.toLowerCase();

  const firstHalf = s.slice(0, s.length / 2);
  const secondHalf = s.slice(s.length / 2);
  let count1 = 0;
  let count2 = 0;

  for (let i = 0; i < firstHalf.length; i++) {
    if (vowels.includes(firstHalf[i])) count1 += 1;
    if (vowels.includes(secondHalf[i])) count2 += 1;
  }

  return count1 === count2;
}

/* 
    _____________________

    Vowel Balance: Most Elegant Solution
    _____________________
*/

function isBalanced(s) {
  const vowels = 'aeiou';
  s = s.toLowerCase();

  const mid = Math.floor(s.length / 2);
  let count = 0;

  for (let i = 0; i < mid; i++) {
    if (vowels.includes(s[i])) count++;
    if (vowels.includes(s[s.length - 1 - i])) count--;
  }

  return count === 0;
}
/* --------------------------------------------------------- */
