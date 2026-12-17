
/**
 * @param {number[]} nums
 * @return {number}
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var longestArithmetic = function(nums) {
    const n = nums.length;

    if (n <= 2) return n;

    const left = new Array(n).fill(2);
    const right = new Array(n).fill(2);

    // 1. Calculate arithmetic lengths from the left
    for (let i = 2; i < n; i++) {
        if (
            nums[i] - nums[i - 1] ===
            nums[i - 1] - nums[i - 2]
        ) {
            left[i] = left[i - 1] + 1;
        }
    }

    // 2. Calculate arithmetic lengths from the right
    for (let i = n - 3; i >= 0; i--) {
        if (
            nums[i + 1] - nums[i] ===
            nums[i + 2] - nums[i + 1]
        ) {
            right[i] = right[i + 1] + 1;
        }
    }

    // 3. Find the best result without replacement
    let answer = 2;

    for (let i = 0; i < n; i++) {
        answer = Math.max(answer, left[i], right[i]);
    }

    // 4. Try replacing each element
    for (let i = 0; i < n; i++) {

        // Replace the first element
        if (i === 0) {
            answer = Math.max(answer, right[1] + 1);
            continue;
        }

        // Replace the last element
        if (i === n - 1) {
            answer = Math.max(answer, left[n - 2] + 1);
            continue;
        }

        // Extend from the left or right
        answer = Math.max(
            answer,
            left[i - 1] + 1,
            right[i + 1] + 1
        );

        // Try connecting both sides
        const diff = nums[i + 1] - nums[i - 1];

        // The replacement must be an integer
        if (diff % 2 === 0) {
            const d = diff / 2;

            let leftLen = 1;
            let rightLen = 1;

            // Check whether the left side can be extended
            if (
                i >= 2 &&
                nums[i - 1] - nums[i - 2] === d
            ) {
                leftLen = left[i - 1];
            }

            // Check whether the right side can be extended
            if (
                i + 2 < n &&
                nums[i + 2] - nums[i + 1] === d
            ) {
                rightLen = right[i + 1];
            }

            answer = Math.max(
                answer,
                leftLen + 1 + rightLen
            );
        }
    }

    return answer;
};


console.log(longestArithmetic([9,7,5,10,1]));