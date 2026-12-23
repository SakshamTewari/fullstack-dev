// GFG-https://www.geeksforgeeks.org/problems/segregate-0s-and-1s5106/1

function rearrange(arr) {
  let zero = 0;
  let high = 0;

  while (high < arr.length) {
    if (arr[high] === 0) {
      [arr[zero], arr[high]] = [arr[high], arr[zero]];
      zero++;
    }
    high++;
  }
  return arr;
}

// Test

console.log(rearrange([1, 0, 1, 0, 0, 1, 0]));
