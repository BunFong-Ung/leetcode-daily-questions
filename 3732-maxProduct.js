function maxProduct (nums) {
    const M = 100000;
    let first = 0;
    let second = 0;

    for (const x of nums) {
        const a = Math.abs(x);
        if (a >= first) {
            second = first;
            first = a;
        } else if (a > second) {
            second = a;
        }
    }

    return M * first * second;
}

console.log(maxProduct([-5,7,0]));