function minMoves2(nums) {
    const sorted = nums.sort((a, b) => a - b);
    let left = 0;
    let right = sorted.length - 1;
    let moves = 0;

    while (left < right) {
        moves += sorted[right] - sorted[left];
        left++;
        right--;
    }

    return moves;
}

console.log(minMoves2([1,2,3]));

console.log(minMoves2([1,10,2,9]));