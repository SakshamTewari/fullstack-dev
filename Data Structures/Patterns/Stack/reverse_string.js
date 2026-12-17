// Leetcode-344

function reverseString(s) {
  let stack = [];
  let res = [];

  for (let char of s) {
    stack.push(char);
  }

  while (stack.length) {
    res.push(stack.pop());
  }

  return res.join("");
}

// Test

console.log(reverseString("abcd"));
