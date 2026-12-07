function totalNumbers(digits) {
    const freq = new Array(10).fill(0);
    for (const digit of digits) freq[digit]++;
    
    let count = 0;

    for (let h = 1; h <= 9; h++) {
        for (let t = 0; t <= 9; t++) {
            for (let u = 0; u <= 8; u += 2) {
                if (canForm(freq, h, t, u)) {
                    count++;
                }
            }
        }
    }

    return count;
}

function canForm(freq, h, t, u) {
    const need = new Array(10).fill(0);
    need[h]++;
    need[t]++;
    need[u]++;

    for (let digit = 0; digit <= 9; digit++) {
        if (need[digit] > freq[digit]) return false;
    }

    return true;
}

console.log(totalNumbers([1,2,3,4]));