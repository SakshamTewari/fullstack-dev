// Leetcode-2487

class Node {
  constructor(val) {
    this.val = val;
    this.next = null;
  }
}

function removeNodesReverse(head) {
  // reverse
  function reverse(head) {
    let prev = null;
    let curr = head;

    while (curr) {
      let temp = curr.next;
      curr.next = prev;
      prev = curr;
    }
    return prev;
  }

  head = reverse(head);
}

function removeNodesStack(head) {
  let stack = [];
  let curr = head;

  while (curr) {
    while (stack.length > 0 && stack[stack.length - 1].val < curr.val) {
      stack.pop();
    }
    stack.push(curr);
    curr = curr.next;
  }

  let dummy = new Node(0);
  let tail = dummy;

  for (let node of stack) {
    tail.next = node;
    tail = tail.next;
  }

  tail.next = null;

  return dummy.next;
}

// Test

let head = new Node(5);
head.next = new Node(2);
head.next.next = new Node(13);
head.next.next.next = new Node(3);
head.next.next.next.next = new Node(8);

console.log(removeNodesStack(head));
