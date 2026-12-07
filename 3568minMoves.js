function minMoves(classroom, energy) {
  const m = classroom.length;
  const n = classroom[0].length;
  const grid = classroom;

  let start = null;
  const litterPositions = [];

  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      const ch = grid[r][c];
      if (ch === 'S') start = [r, c];
      else if (ch === 'L') litterPositions.push([r, c]);
    }
  }

  const L = litterPositions.length;
  if (L === 0) return 0;

  const litterIndex = new Map();
  litterPositions.forEach(([r, c], i) => litterIndex.set(r * n + c, i));

  const fullMask = (1 << L) - 1;
  const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
  const numMasks = 1 << L;

  // bestEnergy[(r*n + c)*numMasks + mask] = highest energy reached at this (r,c,mask)
  const bestEnergy = new Int16Array(m * n * numMasks).fill(-1);

  const startIdx = (start[0] * n + start[1]) * numMasks + 0;
  bestEnergy[startIdx] = energy;

  let queue = [[start[0], start[1], energy, 0]];
  let moves = 0;

  while (queue.length > 0) {
    const nextQueue = [];

    for (const [r, c, e, mask] of queue) {
      if (mask === fullMask) return moves;
      if (e === 0) continue;

      for (const [dr, dc] of dirs) {
        const nr = r + dr, nc = c + dc;
        if (nr < 0 || nr >= m || nc < 0 || nc >= n) continue;
        const ch = grid[nr][nc];
        if (ch === 'X') continue;

        let newEnergy = e - 1;
        let newMask = mask;

        if (ch === 'R') {
          newEnergy = energy;
        } else if (ch === 'L') {
          const idx = litterIndex.get(nr * n + nc);
          if (idx !== undefined && !(mask & (1 << idx))) {
            newMask = mask | (1 << idx);
          }
        }

        const stateIdx = (nr * n + nc) * numMasks + newMask;
        if (newEnergy > bestEnergy[stateIdx]) {
          bestEnergy[stateIdx] = newEnergy;
          nextQueue.push([nr, nc, newEnergy, newMask]);
        }
      }
    }

    queue = nextQueue;
    moves++;
  }

  return -1;
}

console.log(minMoves(["S.", "XL"], 2));