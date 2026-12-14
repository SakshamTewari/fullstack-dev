// Leetcode-739

function dailyTemperatures(temperatures) {
  let result = new Array(temperatures.length).fill(0);
  let stack = [];

  for (let i = 0; i < temperatures.length; i++) {
    while (
      stack.length > 0 &&
      temperatures[i] > temperatures[stack[stack.length - 1]]
    ) {
      let prevIndex = stack.pop();
      result[prevIndex] = i - prevIndex;
    }
    stack.push(i);
  }
  return result;
}

// Test

console.log(dailyTemperatures([73, 74, 75, 71, 69, 72, 76, 73]));
