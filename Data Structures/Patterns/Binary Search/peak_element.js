// Leetcode-162

function peakElement(nums) {
  let low = 0;
  let high = nums.length - 1;

  while (low < high) {
    let mid = Math.floor(low + (high - low) / 2);

    if (nums[mid] < nums[mid + 1]) {
      low = mid + 1;
    } else {
      high = mid;
    }
  }
  return low;
}

// Test

console.log(peakElement([1, 2, 1, 3, 5, 6, 4]));
