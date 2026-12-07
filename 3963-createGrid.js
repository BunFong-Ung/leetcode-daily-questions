function createGrid(m, n) {
    const grid = [];

    for (let i = 0; i < m; i++) {
        let row = "";
        for (let j = 0; j < n; j++) {
            // Free cells: the whole top row and the whole last column
            row += (i === 0 || j === n - 1) ? "." : "#";
        }
        grid.push(row);
    }

    return grid;
}

console.log(createGrid(2, 3));

