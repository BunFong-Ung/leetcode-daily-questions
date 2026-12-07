function removeOuterParentheses(s) {
    let depth = 0;
    let result = "";

    for (const char of s) {
        if (char === "(") {
            if (depth > 0) result += char;
            depth++;
        } else {
            depth--;
            if (depth > 0) result += char;
        }
    }

    return result;
}

console.log(removeOuterParentheses("(()())(())"));