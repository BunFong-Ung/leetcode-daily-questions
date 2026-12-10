function arrayChange(nums, operations) {
    const position = new Map();
    for (let i = 0; i < nums.length; i++) {
        position.set(nums[i], i);
    }

    for (const [from, to] of operations) {
        const idx = position.get(from);
        nums[idx] = to;
        position.delete(from);
        position.set(to, idx);
    }

    return nums;
}

console.log(arrayChange([1,2,4,6], [[1,3],[4,7],[6,1]]));
// output should be [3,2,7,1]