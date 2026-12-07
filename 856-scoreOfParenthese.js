function scoreOfParenthese(s) {
    const stack = [0];
    for (const char of s) {
        if (char === "(") {
            stack.push(0);
        } else {
            const inner = stack.pop();
            const score = inner === 0 ? 1 : inner * 2;
            stack[stack.length - 1] += score;
            console.log(stack);
        }
    }
    return stack[0];
}

console.log(scoreOfParenthese("(()(()))"));

// stack = [0, 0, ]