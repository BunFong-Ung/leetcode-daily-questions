function maxSelectedElements(nums) {
    const sorted = [...nums].sort((a, b) => a - b);
    const dp = new Map();   // dp.get(v) = longest consecutive run that ends at value v
    let best = 0;

    for (const x of sorted) {
        const up = (dp.get(x) ?? 0) + 1;       // raise x to x+1, extending a run that ends at x
        const stay = (dp.get(x - 1) ?? 0) + 1; // keep x as is, extending a run that ends at x-1

        dp.set(x + 1, Math.max(dp.get(x + 1) ?? 0, up));
        dp.set(x, Math.max(dp.get(x) ?? 0, stay));
        best = Math.max(best, up, stay);
    }

    return best;
}

console.log(maxSelectedElements([2,1,5,1,1]));