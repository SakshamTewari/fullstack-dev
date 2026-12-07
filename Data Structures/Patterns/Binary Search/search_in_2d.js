// Leetcode-74

function searchIn2D(matrix, target) {
  let rows = matrix.length;
  let cols = matrix[0].length;
  let low = 0;
  let high = rows * cols - 1;

  while (low <= high) {
    let mid = Math.floor(low + (high - low) / 2);

    let row = Math.floor(mid / cols);
    let col = mid % cols;

    if (matrix[row][col] === target) {
      return true;
    } else if (matrix[row][col] < target) {
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }
  return false;
}

// Test

console.log(
  searchIn2D(
    [
      [1, 3, 5, 7],
      [10, 11, 16, 20],
      [23, 30, 34, 60],
    ],
    3,
  ),
);
