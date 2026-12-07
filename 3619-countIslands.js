function countIslands(grid, k) {
    const rows = grid.length;
    const cols = grid[0].length;
    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    let count = 0;

    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (grid[r][c] <= 0) continue;

            let sum = 0;
            const stack = [[r, c]];
            sum = (sum + grid[r][c]) % k;
            grid[r][c] = 0;

            while (stack.length > 0) {
                const [cr, cc] = stack.pop();
                for (const [dr, dc] of dirs) {
                    const nr = cr + dr;
                    const nc = cc + dc;
                    if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] > 0) {
                        sum = (sum + grid[nr][nc]) % k;
                        grid[nr][nc] = 0; // mark visited
                        stack.push([nr, nc]);
                    }
                }
            }

            if (sum === 0 ) count++;
        }
    }

    return count;
}

console.log(countIslands([[0,2,1,0,0],[0,5,0,0,5],[0,0,1,0,0],[0,1,4,7,0],[0,2,0,0,8]], 5));