function uniquePaths(grid) {
    const MOD = 1000000007;
    const m = grid.length, n = grid[0].length;
    if (m === 1 && n === 1) return 1;

    // R[i][j] = ways to arrive at (i, j) while moving right
    // D[i][j] = ways to arrive at (i, j) while moving down
    const R = Array.from({ length: m }, () => new Array(n).fill(0));
    const D = Array.from({ length: m }, () => new Array(n).fill(0));

    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            let goRight, goDown; // ways leaving this cell to the right / downward

            if (i === 0 && j === 0) {
                goRight = 1;
                goDown = 1;
            } else if (grid[i][j] === 0) {
                // Empty cell: the robot can continue either way
                goRight = goDown = (R[i][j] + D[i][j]) % MOD;
            } else {
                // Mirror: arriving while moving right turns down, arriving while moving down turns right
                goRight = D[i][j];
                goDown = R[i][j];
            }

            if (j + 1 < n) R[i][j + 1] = (R[i][j + 1] + goRight) % MOD;
            if (i + 1 < m) D[i + 1][j] = (D[i + 1][j] + goDown) % MOD;
        }
    }

    // A mirror in the last cell reflects the robot out of the grid
    if (grid[m - 1][n - 1] === 1) return 0;
    return (R[m - 1][n - 1] + D[m - 1][n - 1]) % MOD;
}

console.log(uniquePaths([[0,1,0],[0,0,1],[1,0,0]]));