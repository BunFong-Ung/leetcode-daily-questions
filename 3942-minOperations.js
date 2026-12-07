function minOperations(nums) {
    const n = nums.length;

    let ascending = true;
    let descending = true;

    for (let i = 0; i < n; i++) {
        const next = nums[(i + 1) % n];
        if (next !== (nums[i] + 1) % n) ascending = false;
        if (next !== (nums[i] - 1 + n) % n) descending = false;
    }

    if (!ascending && !descending) {
        return -1;
    }

    const k = nums[0];
    let best = Infinity;

    if (ascending) {
        best = Math.min(best, k === 0 ? 0 : Math.min(n - k, k + 2));
    }

    if (descending) {
        const c = (k + 1) % n;
        best = Math.min(best, Math.min(c, (n - c) % n) + 1);
    }

    return best;
}

console.log(minOperations([0,2,1]));