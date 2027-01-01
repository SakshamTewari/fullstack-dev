// Leetcode-345

function reverseVowels(s) {
  let vowels = new Set(["a", "e", "i", "o", "u"]);
  let arr = s.split("");

  let low = 0;
  let high = s.length - 1;

  while (low < high) {
    while (low < high && !vowels.has(arr[low].toLowerCase())) {
      low++;
    }
    while (low < high && !vowels.has(arr[high].toLowerCase())) {
      high--;
    }
    if (low < high) {
      [arr[low], arr[high]] = [arr[high], arr[low]];
      low++;
      high--;
    }
  }
  return arr.join("");
}

// Test

console.log(reverseVowels("IceCreAm"));
