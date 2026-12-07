function removeInvalidParentheses(s) {
    console.log(2500 % 1024);
    console.log(Math.floor(2500 / 1024));
    function isValid(str) {
        let count = 0;
        for (const char of str) {
            if (char === "(") count++;
            else if (char === ")") {
                count--;
                if (count < 0) return false;
            }
        }
        return count === 0;
    }

    const visited = new Set([s]);
    let queue = [s];

    while (queue.length > 0) {
        const validAtThisLevel = queue.filter(isValid);
        if (validAtThisLevel.length > 0) {
            return validAtThisLevel;
        }

        const nextQueue = [];
        for (const str of queue) {
            for (let i = 0; i < str.length; i++) {
                if (str[i] !== "(" && str[i] !== ")") continue; // only remove brackets
                const candidate = str.slice(0, i) + str.slice(i + 1);
                if (!visited.has(candidate)) {
                    visited.add(candidate);
                    nextQueue.push(candidate);
                }
            }
        }
        queue = nextQueue;
    }
    
    return [""]; // nothing valid found at any level — only the empty string works
}

console.log(removeInvalidParentheses("()())()"));