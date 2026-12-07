function sumCounts(nums) {
    const n = nums.length;
    let total = 0;

    for (let i = 0; i < n; i++) {
        const seen = new Set();
        for (let j = i; j < n; j++) {
            seen.add(nums[j]);
            total += seen.size * seen.size;
        }
    }
    
    return total;
}

console.log(sumCounts([1,2,1]));