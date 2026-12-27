// GFG-https://www.geeksforgeeks.org/problems/count-triplets-with-sum-smaller-than-x5549/1

function tripletsSmallerSum(arr, sum) {
  arr.sort((a, b) => a - b);
  let count = 0;

  for (let i = 0; i < arr.length - 2; i++) {
    let low = i + 1;
    let high = arr.length - 1;

    while (low < high) {
      let currSum = arr[i] + arr[low] + arr[high];

      if (currSum < sum) {
        count += high - low;
        low++;
      }
      high--;
    }
  }
  return count;
}

// Test

console.log(tripletsSmallerSum([5, 1, 3, 4, 7], 12));
console.log(tripletsSmallerSum([-2, 0, 1, 3], 2));
