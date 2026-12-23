function appealSum(s) {
    const lastSeen = new Array(26).fill(-1);

    let currentAppeal = 0;
    let totalAppeal = 0;

    for (let i = 0; i < s.length; i++) {
        let value = s.charCodeAt(i);
        const index = s.charCodeAt(i) - 97;

        currentAppeal += i - lastSeen[index];
        lastSeen[index] = i;
        totalAppeal += currentAppeal;
    }

    return totalAppeal;
}

console.log(appealSum("abbca"));