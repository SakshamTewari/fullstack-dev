// Leetcode-18

function quadrupleSum(nums, target) {
  nums.sort((a, b) => a - b);
  let res = [];

  for (let i = 0; i < nums.length - 3; i++) {
    if (i > 0 && nums[i] === nums[i - 1]) continue;
    for (let j = i + 1; j < nums.length - 2; j++) {
      if (j > i + 1 && nums[j] === nums[j - 1]) continue;
      let low = j + 1;
      let high = nums.length - 1;

      while (low < high) {
        let currSum = nums[i] + nums[j] + nums[low] + nums[high];

        if (currSum === target) {
          res.push([nums[i], nums[j], nums[low], nums[high]]);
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
        } else if (currSum < target) {
          low++;
        } else {
          high--;
        }
      }
    }
  }
  return res;
}

// Test

console.log(quadrupleSum([1, 0, -1, 0, -2, 2], 0));
