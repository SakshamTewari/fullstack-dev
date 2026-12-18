// GFG-https://www.geeksforgeeks.org/dsa/find-position-element-sorted-array-infinite-numbers/

function infiniteArray(arr, k) {
  let low = 0;
  let high = 1;

  // find search range
  while (high < arr.length && arr[high] < k) {
    low = high;
    high = high * 2;
  }

  high = Math.min(high, arr.length - 1);

  // search
  while (low <= high) {
    let mid = Math.floor(low + (high - low) / 2);

    if (arr[mid] === k) {
      return mid;
    } else if (arr[mid] < k) {
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }

  return -1;
}

// Test

console.log(infiniteArray([3, 5, 7, 9, 10, 90, 100, 130, 140, 160, 170], 10));
