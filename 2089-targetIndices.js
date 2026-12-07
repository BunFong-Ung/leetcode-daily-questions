function targetIndices(nums, target) {
    let ans = [];
    nums.sort((a, b) => a - b);
    for (let i = 0; i < nums.length; i++) {
        if (nums[i] === target) {
            ans.push(i);
        }
    }

    return ans;
}

console.log(targetIndices([1,2,5,2,3], 2));
console.log(targetIndices([1,2,5,2,3], 3));
console.log(targetIndices([48,90,9,21,31,35,19,69,29,52,100,54,21,86,6,45,42,5,62,77,15,38], 6));