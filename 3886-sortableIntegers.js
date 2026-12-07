function sortableIntegers (nums) {
    const n = nums.length;

    function isSortable(k) {
        let prevMax = -Infinity;

        for (let start = 0; start < n; start +=k) {
            let min = Infinity;
            let max = -Infinity;
            let descents = 0;

            for (let i = 0; i < k; i++) {
                const cur = nums[start + i];
                const next = nums[start + (i + 1) % k];

                if (cur > next) descents++;
                min = Math.min(min, cur);
                max = Math.max(max, cur);
            }

            if (descents > 1) return false;
            if (min < prevMax) return false;

            prevMax = max;
        }

        return true;
    }

    let total = 0;
    for (let k = 1; k <= n; k++) {
        if (n % k === 0 && isSortable(k)) total += k;
    }

    return total;
}

console.log(sortableIntegers([7,6,5]));