function minMoves(nums) {
    let min = Infinity;
    let sum = 0;
    for (const num of nums) {
        sum += num;
        if (num < min) min = num;
    }
    return sum - min * nums.length;
}

console.log(minMoves([1,10,2,9]));