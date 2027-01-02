// Leetcode-11

function containerWater(height) {
  let max = 0;

  let low = 0;
  let high = height.length - 1;

  while (low < high) {
    let area = Math.min(height[low], height[high]) * (high - low);

    max = Math.max(max, area);

    if (height[low] < height[high]) {
      low++;
    } else {
      high--;
    }
  }
  return max;
}

// Test

console.log(containerWater([1, 8, 6, 2, 5, 4, 8, 3, 7]));
