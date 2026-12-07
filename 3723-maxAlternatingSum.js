function maxAlternatingSum(nums) {
    const squares = nums.map((num) => num * num).sort((a, b) => b - a);
    const plusCount = Math.ceil(squares.length / 2);
    let score = 0;
    for (let i = 0; i < squares.length; i++) {
        score += i < plusCount ? squares[i] : -squares[i];
    }

    return score;
}

console.log(maxAlternatingSum([1,2,3]));