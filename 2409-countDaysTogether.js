function countDaysTogether(arriveAlice, leaveAlice, arriveBob, leaveBob) {
    const daysInMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

    function toDayOfYear(date) {
        const month = parseInt(date.slice(0, 2), 10);
        const day = parseInt(date.slice(3), 10);

        let total = day;
        for (let m = 0; m < month - 1; m++) {
            total += daysInMonth[m];
        }

        return total;
    }

    const start = Math.max(toDayOfYear(arriveAlice), toDayOfYear(arriveBob));
    const end = Math.min(toDayOfYear(leaveAlice), toDayOfYear(leaveBob));
    
    return Math.max(0, end - start + 1);
}

console.log(countDaysTogether("09-01", "10-19", "06-19", "10-20"));