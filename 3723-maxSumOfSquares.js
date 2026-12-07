function maxSumOfSquares(num, sum) {
    if (sum > 9 * num) return "";

    let result = "";
    let remaining = sum;

    for (let i = 0; i < num; i++) {
        const digit = Math.min(9, remaining);
        result += digit;
        remaining -= digit;
    }

    return result;
}

console.log(maxSumOfSquares(1, 10));