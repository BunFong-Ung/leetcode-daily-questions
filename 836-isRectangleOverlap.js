function isRectangleOverlap(rec1, rec2) {
    const [x1, y1, x2, y2] = rec1;
    const [x3, y3, x4, y4] = rec2;

    const onOverlap = x2 <= x3 || x1 >= x4 || y2 <= x3 || y1 >= y4;
    return !onOverlap;
}

console.log(isRectangleOverlap([0,0,2,2], [1,1,3,3]));
