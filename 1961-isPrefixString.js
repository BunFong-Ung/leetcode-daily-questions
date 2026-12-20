function isPrefixString(s, words) {
    let i = 0;

    for (const word of words) {
        if (i + word.length > s.length || s.startsWith(word, i) === false) {
            return false;
        }
        i += word.length;
        if (i === s.length) return true;
    }

    return false;
}

console.log(isPrefixString("iloveleetcode", ["i","love","leetcode","apples"]));