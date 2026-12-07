function reverseDegree(str) {
    let sum = 0;

    for (let i = 0; i < str.length; i++) {
        const charValue = 26 - (str.charCodeAt(i) - 'a'.charCodeAt(0));
        const position = i + 1;
        sum += charValue * position;
    }

    return sum;
}

console.log(reverseDegree('abc'));