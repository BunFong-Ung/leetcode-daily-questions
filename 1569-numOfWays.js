function numOfWays(nums) {
    const MOD = 1000000007n;
    const n = nums.length;

    const C = Array.from({ length: n + 1 }, () => new Array(n + 1).fill(0n));
    for (let i = 0; i <= n; i++) {
        C[i][0] = 1n;
        for (let j = 1; j <= i; j++) {
            C[i][j] = (C[i - 1][j - 1] + C[i - 1][j]) % MOD;
        }
    }

    function ways(arr) {
        if (arr.length <= 2) return 1n;
        
        const root = arr[0];
        const left = arr.filter(x => x < root);
        const right = arr.filter(x => x > root);

        return C[arr.length - 1][left.length] * ways(left) % MOD * ways(right) % MOD;
    }

    return Number((ways(nums) - 1n + MOD) % MOD);
}

console.log(numOfWays([2,1,3]));