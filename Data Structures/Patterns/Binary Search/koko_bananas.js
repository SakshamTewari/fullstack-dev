// Leetcode-875

function kokoBananas(piles, h) {
  let low = 1; // min speed
  let high = Math.max(...piles); // max speed
  let result = high;

  while (low <= high) {
    let mid = Math.floor(low + (high - low) / 2);

    let hoursForThisSpeed = 0;

    for (let pile of piles) {
      hoursForThisSpeed += Math.ceil(pile / mid);
    }

    if (hoursForThisSpeed <= h) {
      result = mid;
      high = mid - 1;
    } else {
      low = mid + 1;
    }
  }

  return result;
}

// Test

console.log(kokoBananas([3, 6, 7, 11], 8));
