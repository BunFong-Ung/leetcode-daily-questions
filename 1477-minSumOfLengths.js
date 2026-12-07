function minSumOfLengths(arr, target) {
    const n = arr.length;
    const INF = Infinity;

    const minLenEndingBy = new Array(n).fill(INF);

    let left = 0;
    let sum = 0;
    let best = INF;
    let result = INF;

    for (let right = 0; right < n; right++) {
        sum += arr[right];

        while (sum > target && left <= right) {
            sum -= arr[left];
            left++;
        }

        if (sum === target) {
            const currentLen = right - left + 1;
            const prevBest = left > 0 ? minLenEndingBy[left - 1] : INF;

            if (prevBest !== INF) {
                result = Math.min(result, prevBest + currentLen);
            }

            best = Math.min(best, currentLen);
        }

        minLenEndingBy[right] = best;
    }
    return result === INF ? -1 : result;
}