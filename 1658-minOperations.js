function minOperations(nums, x) {
    const target = nums.reduce((a, b) => a + b, 0) - x;
    if (target < 0) return -1;
    if (target === 0) return nums.length;

    let best = -1;
    let left = 0;
    let windowSum = 0;

    for (let right = 0; right < nums.length; right++) {
        windowSum += nums[right];
        while(windowSum > target && left <= right) {
            windowSum -= nums[left];
            left++;
        }

        if (windowSum === target) {
            best = Math.max(best, right - left + 1);
        }
    }

    return best !== -1 ? nums.length - best : -1;
}

console.log(minOperations([1,1,4,2,3], 5));