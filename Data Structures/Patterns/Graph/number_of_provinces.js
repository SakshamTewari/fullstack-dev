// Leetcode-547

function numberOfProvinces(isConnected) {
  let provinces = 0;
  let visited = new Set();

  for (let city = 0; city < isConnected.length; city++) {
    if (!visited.has(city)) {
      provinces++;
      traverse(city);
    }
  }

  function traverse(city) {
    if (visited.has(city)) return;

    visited.add(city);

    for (let neighbor = 0; neighbor < isConnected[city].length; neighbor++) {
      if (isConnected[city][neighbor] === 1) {
        traverse(neighbor);
      }
    }
  }
  return provinces;
}

// Test

console.log(
  numberOfProvinces([
    [1, 1, 0],
    [1, 1, 0],
    [0, 0, 1],
  ]),
);
