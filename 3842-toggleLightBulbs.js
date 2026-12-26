function toggleLightBulbs(bulbs) {
    let seen = {};
    let result = [];

    for (let bulb of bulbs) {
        if (seen[bulb]) {
            delete seen[bulb];
        } else {
            seen[bulb] = bulb;
        }
    }

    for (let item in seen) {
        result.push(parseInt(item));
    }


    return result;
}

console.log(toggleLightBulbs([1,1,1]));