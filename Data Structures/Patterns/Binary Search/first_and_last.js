// Leetcode-34

function firstAndLast(nums, target) {
  function first() {
    let low = 0;
    let high = nums.length - 1;
    let result = -1;

    while (low <= high) {
      let mid = Math.floor(low + (high - low) / 2);

      if (nums[mid] === target) {
        result = mid;
        high = mid - 1;
      } else if (nums[mid] < target) {
        low = mid + 1;
      } else {
        high = mid - 1;
      }
    }
    return result;
  }

  function last() {
    let low = 0;
    let high = nums.length - 1;
    let result = -1;

    while (low <= high) {
      let mid = Math.floor(low + (high - low) / 2);

      if (nums[mid] === target) {
        result = mid;
        low = mid + 1;
      } else if (nums[mid] < target) {
        low = mid + 1;
      } else {
        high = mid - 1;
      }
    }

    return result;
  }

  return [first(), last()];
}

// Test

console.log(firstAndLast([5, 7, 7, 8, 8, 10], 8));
