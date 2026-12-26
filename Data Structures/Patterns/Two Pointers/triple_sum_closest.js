// Leetcode-16

function tripleSumClosest(nums, target) {
  nums.sort((a, b) => a - b);
  let closest = nums[0] + nums[1] + nums[2];

  for (let i = 0; i < nums.length - 2; i++) {
    let low = i + 1;
    let high = nums.length - 1;

    while (low < high) {
      let currSum = nums[low] + nums[high] + nums[i];

      if (currSum === target) {
        return currSum;
      }

      if (Math.abs(currSum - target) < Math.abs(closest - target)) {
        closest = currSum;
      }

      if (currSum < target) {
        low++;
      } else {
        high--;
      }
    }
  }
  return closest;
}

// Test

console.log(tripleSumClosest([-1, 2, 1, -4], 1));
