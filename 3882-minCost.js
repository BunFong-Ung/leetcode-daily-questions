function minCost(grid) {
    const rows = grid.length;
    const cols = grid[0].length;
    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            if (i === 0 && j < cols ) {
                console.log(grid[i][j]);
            } else {
                console.log(grid[i][j + 1]);
            }
        }
    }
}

console.log(minCost([[1,2],[3,4]]));