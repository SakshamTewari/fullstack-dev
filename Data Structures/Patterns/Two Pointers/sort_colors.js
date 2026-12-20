// Leetcode-75

function sortColors(nums) {
  let zero = 0;
  let curr = 0;
  let two = nums.length - 1;

  while (curr <= two) {
    if (nums[curr] === 0) {
      [nums[zero], nums[curr]] = [nums[curr], nums[zero]];
      zero++;
      curr++;
    } else if (nums[curr] === 1) {
      curr++;
    } else {
      [nums[curr], nums[two]] = [nums[two], nums[curr]];
      two--;
    }
  }
  return nums;
}

// Test

console.log(sortColors([2, 0, 2, 1, 1, 0]));
