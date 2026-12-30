// Leetcode-581

function unsortedSubarray(nums) {
  let left = -1;
  let right = -1;

  let max = nums[0];
  let min = nums[nums.length - 1];

  // Left to right
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] < max) {
      right = i;
    } else {
      max = nums[i];
    }
  }

  // Right to left
  for (let i = nums.length - 1; i >= 0; i--) {
    if (nums[i] > min) {
      left = i;
    } else {
      min = nums[i];
    }
  }

  return right === -1 ? 0 : right - left + 1;
}

// Test

console.log(unsortedSubarray([2, 6, 4, 8, 10, 9, 15]));
