// Leetcode-844

function backspaceStringCompare(s, t) {
  let i = s.length - 1;
  let j = t.length - 1;

  while (i >= 0 || j >= 0) {
    let backspaceS = 0;
    let backspaceT = 0;

    while (i >= 0) {
      if (s[i] === "#") {
        backspaceS++;
        i--;
      } else if (backspaceS > 0) {
        backspaceS--;
        i--;
      } else {
        break;
      }
    }

    while (j >= 0) {
      if (t[j] === "#") {
        backspaceT++;
        j--;
      } else if (backspaceT > 0) {
        backspaceT--;
        j--;
      } else {
        break;
      }
    }

    if (i >= 0 && j >= 0 && s[i] !== t[j]) {
      return false;
    }

    if (i >= 0 !== j >= 0) {
      return false;
    }

    i--;
    j--;
  }

  return true;
}

// Test

console.log(backspaceStringCompare("ab#c", "ad#c"));
