function sortPermuation(nums) {
    let k = -1;

    for (let i = 0; i < nums.length; i++) {
        if (nums[i] !== i) {
            k &= nums[i]; 
        }
    }

    return k === -1 ? 0 : k;
}

console.log(sortPermuation([0,3,2,1]));