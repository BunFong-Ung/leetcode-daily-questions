function nodesBetweenCriticalPoints(head) {
    let firstIdx = -1;
    let prevCriticalIdx = -1;
    let lastIdx = -1;
    let minDistance = Infinity;

    let prev = head;
    let curr = head.next;
    let index = 1;

    while(curr.next !== null) {
        const isMaxima = curr.val > prev.val && curr.val > curr.next.val;
        const isMinima = curr.val < prev.val && curr.val < curr.next.val;


        if (isMaxima || isMinima) {
            if (firstIdx === -1) {
                firstIdx = index;
            } else {
                minDistance = Math.min(minDistance, index - prevCriticalIdx);
            }
            prevCriticalIdx = index;
            lastIdx = index;
        }

        prev = curr;
        curr = curr.next;
        index++;
    }

    if (firstIdx === -1 || firstIdx === lastIdx) {
        return [-1, -1]; // fewer than 2 critical points
    }

    const maxDistance = lastIdx - firstIdx;
    return [minDistance, maxDistance];
}

console.log(nodesBetweenCriticalPoints([3,1]));