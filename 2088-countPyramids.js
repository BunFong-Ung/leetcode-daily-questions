
var countPyramids = function(grid) {
    const m = grid.length;
    const n = grid[0].length;

    // Count normal or inverse pyramids
    function count(reverse) {
        let prev = new Array(n).fill(0);
        let total = 0;

        // Normal: bottom to top
        // Inverse: top to bottom
        for (let step = 0; step < m; step++) {
            const i = reverse ? step : m - 1 - step;

            const curr = new Array(n).fill(0);

            for (let j = 0; j < n; j++) {
                if (grid[i][j] === 0) {
                    continue;
                }

                // Check boundaries
                if (j === 0 || j === n - 1) {
                    curr[j] = 1;
                } else {
                    curr[j] = 1 + Math.min(
                        prev[j - 1],
                        prev[j],
                        prev[j + 1]
                    );
                }

                // Exclude height-1 pyramids
                total += curr[j] - 1;
            }

            prev = curr;
        }

        return total;
    }

    // Normal pyramids + inverse pyramids
    return count(false) + count(true);
};


console.log(countPyramids([[0,1,1,0],[1,1,1,1]]));