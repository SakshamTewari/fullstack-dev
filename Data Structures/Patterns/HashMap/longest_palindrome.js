// Leetcode-409

function longestPalindrome(s) {
  let set = new Set();
  let length = 0;

  for (let char of s) {
    if (set.has(char)) {
      set.delete(char);
      length += 2;
    } else {
      set.add(char);
    }
  }

  return set.size > 0 ? length + 1 : length;
}

// Test

console.log(longestPalindrome("abccccdd"));
