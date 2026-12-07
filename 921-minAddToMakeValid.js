function minAddToMakeValid(s) {
    let open = 0;
    let moves = 0;

    for (const char of s) {
        if (char === "(") {
            open++;
        } else {
            if (open > 0) {
                open--;
            } else {
                moves++;
            }
        }
    }

    return moves + open;
}

console.log(minAddToMakeValid("()))(("));