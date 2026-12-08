// Leetcode-852

function peakIndex(arr) {
  let low = 0;
  let high = arr.length - 1;

  while (low < high) {
    let mid = Math.floor(low + (high - low) / 2);

    if (arr[mid] < arr[mid + 1]) {
      low = mid + 1;
    } else {
      high = mid;
    }
  }
  return low;
}

// Test

console.log(peakIndex([0, 10, 5, 2]));
