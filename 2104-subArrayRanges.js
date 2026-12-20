/**
 * @param {number[]} nums
 * @return {number}
 */
var subArrayRanges = function (nums) {
  const n = nums.length;

  // Sum of subarray maximums (isMax = true) or minimums (isMax = false)
  const contribution = (isMax) => {
    const left = new Array(n); // number of choices for left endpoint
    const right = new Array(n); // number of choices for right endpoint
    const stack = [];

    // better(a, b): is a "stronger" than b for the chosen mode?
    // For max: a >= b blocks on the left. For min: a <= b blocks on the left.
    for (let i = 0; i < n; i++) {
      while (
        stack.length &&
        (isMax ? nums[stack[stack.length - 1]] < nums[i]
               : nums[stack[stack.length - 1]] > nums[i])
      ) {
        stack.pop();
      }
      left[i] = stack.length ? i - stack[stack.length - 1] : i + 1;
      stack.push(i);
    }

    stack.length = 0;
    for (let i = n - 1; i >= 0; i--) {
      while (
        stack.length &&
        (isMax ? nums[stack[stack.length - 1]] <= nums[i]
               : nums[stack[stack.length - 1]] >= nums[i])
      ) {
        stack.pop();
      }
      right[i] = stack.length ? stack[stack.length - 1] - i : n - i;
      stack.push(i);
    }

    let total = 0;
    for (let i = 0; i < n; i++) {
      total += nums[i] * left[i] * right[i];
    }
    return total;
  };

  return contribution(true) - contribution(false);
};

console.log(subArrayRanges([1,2,3]));