// GFG-https://www.geeksforgeeks.org/problems/ceil-in-a-sorted-array/1

function ceil(arr, x) {
  let result = -1;

  let low = 0;
  let high = arr.length - 1;

  while (low <= high) {
    let mid = Math.floor(low + (high - low) / 2);

    if (arr[mid] >= x) {
      result = mid;
      high = mid - 1;
    } else {
      low = mid + 1;
    }
  }

  return result;
}

// Test

console.log(ceil([1, 2, 8, 10, 11, 12, 19], 5));
