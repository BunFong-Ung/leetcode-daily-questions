function matchReplacement(s, sub,  mappings) {
    const allowed = new Map();
    for (const [oldCh, newCh] of mappings) {
        if (!allowed.has(oldCh)) allowed.set(oldCh, new Set());
        allowed.get(oldCh).add(newCh);
    }

    const n = s.length;
    const m = sub.length;

    // Try every starting position of sub inside s
    for (let i = 0; i + m <= n; i++) {
        let ok = true;
        for (let j = 0; j < m; j++) {
            const a = sub[j];       // character in sub
            const b = s[i + j];     // character in s it has to line up with
            if (a !== b && !allowed.get(a)?.has(b)) {
                ok = false;
                break;
            }
        }
        if (ok) return true;
    }

    return false;
}

console.log(matchReplacement("fool3e7bar", "leet", [["e","3"],["t","7"],["t","8"]]));