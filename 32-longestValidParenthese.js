function longestValidParentheses(s) {
    // let stack = [];
    // let result = '';
    // for (const char of s) {
    //     if (char === "(") {
    //         stack.push(char);
    //     } else {
    //         let validParenthese = stack.pop() + char;
    //         if (validParenthese === "()") {
    //             result += validParenthese
    //         }
    //     }
    // }

    // return result.length;

    const stack = [-1];
    let maxLen = 0;

    for (let i = 0; i < s.length; i++) {
        if (s[i] === "(") {
            stack.push(i);
        } else {
            stack.pop();
            if (stack.length === 0) {
                stack.push(i);
            } else {
                maxLen = Math.max(maxLen, i - stack[stack.length - 1]);
            }
        }
    }

    return maxLen;
}

console.log(longestValidParentheses("()"));

[-1]