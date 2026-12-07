function evaluate(s, knowledge) {
    const map = new Map(knowledge.map(([key, value]) => [key, value]));
    return s.replace(/\(([^)]*)\)/g, (match, key) => {
        return map.has(key) ? map.get(key) : "?";
    });
}

console.log(evaluate("(name)is(age)yearsold", [["name","bob"],["age","two"]]));