function uniformArray(nums1) {
    let minOdd = Infinity;
    let minEven = Infinity;

    for (const num of nums1) {
        if (num % 2 === 0) {
            minEven = Math.min(minEven, num);
        } else {
            minOdd = Math.min(minOdd, num);
        }
    }

    // All numbers are even
    if (minOdd === Infinity) {
        return true;
    }

    // No even numbers -> all numbers are already odd
    if (minEven === Infinity) {
        return true;
    }

    // We need to make all numbers odd.
    // Every even number must be able to subtract
    // a smaller odd number.
    return minOdd < minEven;
}

console.log(uniformArray([1,4,7]));