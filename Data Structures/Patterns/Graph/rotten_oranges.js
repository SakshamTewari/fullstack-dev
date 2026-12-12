// Leetcode-994

function rottenOranges(grid) {
  let queue = [];
  let minutes = 0;
  let fresh = 0;
  let rows = grid.length;
  let cols = grid[0].length;

  let directions = [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
  ];

  // find all rotten and fresh
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === 2) {
        queue.push([r, c]);
      } else if (grid[r][c] === 1) {
        fresh++;
      }
    }
  }

  while (queue.length > 0 && fresh > 0) {
    let size = queue.length;

    for (let i = 0; i < size; i++) {
      let [r, c] = queue.shift();

      for (let [dr, dc] of directions) {
        let nr = r + dr;
        let nc = c + dc;

        if (
          nr >= 0 &&
          nr < rows &&
          nc >= 0 &&
          nc < cols &&
          grid[nr][nc] === 1
        ) {
          grid[nr][nc] = 2;
          fresh--;
          queue.push([nr, nc]);
        }
      }
    }
    minutes++;
  }

  return fresh === 0 ? minutes : -1;
}

// Test

console.log(
  rottenOranges([
    [2, 1, 1],
    [1, 1, 0],
    [0, 1, 1],
  ]),
);
