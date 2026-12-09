var minimumAverageDifference = function(nums) {
    const n = nums.length;
    const total = nums.reduce((a, b) => a + b, 0);

    let prefix = 0;
    let minDiff = Infinity;
    let answer = 0;

    for (let i = 0; i < n; i++) {
        prefix += nums[i];

        const leftAvg = Math.floor(prefix / (i + 1));
        const rightCount = n - i - 1;
        const rightAvg = rightCount === 0 ? 0 : Math.floor((total - prefix) / rightCount);

        const diff = Math.abs(leftAvg - rightAvg);
        if (diff < minDiff) {          // strict "<" keeps the smallest index on ties
            minDiff = diff;
            answer = i;
        }
    }

    return answer;
};

console.log(minimumAverageDifference([2,5,3,9,5,3]));