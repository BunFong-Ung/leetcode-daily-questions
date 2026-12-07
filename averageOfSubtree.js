/**
 * Definition for a binary tree node.
 */

function TreeNode(val, left, right) {
    this.val = (val === undefined ? 0 : val);
    this.left = (left === undefined ? null : left);
    this.right = (right === undefined ? null : right);
}

function averageOfSubtree(root) {
    let result = 0;

    function dfs(node) {
        if (node === null) return [0, 0];

        const [leftSum, leftCount] = dfs(node.left);
        const [rightSum, rightCount] = dfs(node.right);

        const sum = leftSum + rightSum + node.val;
        const count = leftCount + rightCount + 1;
        const average = Math.floor(sum / count);

        if (average === node.val) {
            result++;
        }

        return [sum, count];
    }

    dfs(root);
    return result;
}

// Helper: build a tree from a LeetCode-style level-order array (e.g. [4,8,5,0,1,null,6])
function buildTree(values) {
  if (values.length === 0 || values[0] === null) return null;
 
  const root = new TreeNode(values[0]);
  const queue = [root];
  let i = 1;
 
  while (i < values.length) {
    const current = queue.shift();
 
    if (i < values.length) {
      const leftVal = values[i++];
      if (leftVal !== null) {
        current.left = new TreeNode(leftVal);
        queue.push(current.left);
      }
    }
 
    if (i < values.length) {
      const rightVal = values[i++];
      if (rightVal !== null) {
        current.right = new TreeNode(rightVal);
        queue.push(current.right);
      }
    }
  }
 
  return root;
}

// --- Test cases ---
const test1 = buildTree([4, 8, 5, 0, 1, null, 6]);
console.log("Example 1 output:", averageOfSubtree(test1)); // expected 5