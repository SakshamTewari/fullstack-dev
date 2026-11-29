// Leetcode-1189

function maximumBalloons(s) {
  let count = 0;
  let map = new Map();

  for (let char of s) {
    map.set(char, (map.get(char) || 0) + 1);
  }

  let b = map.get("b") || 0;
  let a = map.get("a") || 0;
  let l = (map.get("l") || 0) / 2;
  let o = (map.get("o") || 0) / 2;
  let n = map.get("n") || 0;

  return Math.floor(Math.min(b, a, l, o, n));
}

console.log(maximumBalloons("ballonoo"));
