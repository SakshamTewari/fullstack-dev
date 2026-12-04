// GFG-https://www.geeksforgeeks.org/problems/number-of-occurrence2259/1

function countOccurences(arr, target) {
  function first() {
    let low = 0,
      high = arr.length - 1;
    let result = -1;

    while (low <= high) {
      let mid = Math.floor(low + (high - low) / 2);

      if (arr[mid] === target) {
        result = mid;
        high = mid - 1;
      } else if (arr[mid] < target) {
        low = mid + 1;
      } else {
        high = mid - 1;
      }
    }
    return result;
  }

  function last() {
    let low = 0,
      high = arr.length - 1;
    let result = -1;

    while (low <= high) {
      let mid = Math.floor(low + (high - low) / 2);

      if (arr[mid] === target) {
        result = mid;
        low = mid + 1;
      } else if (arr[mid] < target) {
        low = mid + 1;
      } else {
        high = mid - 1;
      }
    }
    return result;
  }

  return last() - first() + 1;
}

// Test

console.log(countOccurences([1, 1, 2, 2, 2, 2, 3], 2));
