// Leetcode-15

function tripletSum(nums) {
  nums.sort((a, b) => a - b);

  let result = [];

  for (let i = 0; i < nums.length - 2; i++) {
    let low = i + 1;
    let high = nums.length - 1;

    while (low < high) {
      let sum = nums[i] + nums[low] + nums[high];
      if (sum === 0) {
        result.push([nums[i], nums[low], nums[high]]);
        low++;
        high--;

        // Skip duplicate left values
        while (low < high && nums[low] === nums[low - 1]) {
          low++;
        }
        // Skip duplicate right values
        while (low < high && nums[high] === nums[high + 1]) {
          high--;
        }
      } else if (sum < 0) {
        low++;
      } else {
        high--;
      }
    }
  }
  return result;
}

// Test

console.log(tripletSum([-4, -1, -1, 0, 1, 2]));
