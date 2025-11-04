// ==========================================
// DAY 51: GEOMETRY ALGORITHMS
// ==========================================

// Project 1: Point in Polygon
function pointInPolygon(point, polygon) {
    let inside = false;
    const [x, y] = point;
    
    for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
        const [xi, yi] = polygon[i];
        const [xj, yj] = polygon[j];
        
        const intersect = ((yi > y) !== (yj > y)) &&
                         (x < (xj - xi) * (y - yi) / (yj - yi) + xi);
        
        if (intersect) inside = !inside;
    }
    
    return inside;
}

// Project 2: Convex Hull (Graham Scan)
function convexHull(points) {
    if (points.length < 3) return points;
    
    // Find bottom-most point
    let bottom = 0;
    for (let i = 1; i < points.length; i++) {
        if (points[i][1] < points[bottom][1] ||
            (points[i][1] === points[bottom][1] && points[i][0] < points[bottom][0])) {
            bottom = i;
        }
    }
    
    [points[0], points[bottom]] = [points[bottom], points[0]];
    
    // Sort by polar angle
    points.slice(1).sort((a, b) => {
        const angleA = Math.atan2(a[1] - points[0][1], a[0] - points[0][0]);
        const angleB = Math.atan2(b[1] - points[0][1], b[0] - points[0][0]);
        return angleA - angleB;
    });
    
    const hull = [points[0], points[1]];
    
    for (let i = 2; i < points.length; i++) {
        while (hull.length > 1 && crossProduct(
            hull[hull.length - 2],
            hull[hull.length - 1],
            points[i]
        ) <= 0) {
            hull.pop();
        }
        hull.push(points[i]);
    }
    
    return hull;
}

function crossProduct(o, a, b) {
    return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
}

// Project 3: Closest Pair of Points
function closestPair(points) {
    points.sort((a, b) => a[0] - b[0]);
    return closestPairRec(points);
}

function closestPairRec(points) {
    const n = points.length;
    if (n <= 3) {
        return bruteForceClosest(points);
    }
    
    const mid = Math.floor(n / 2);
    const midPoint = points[mid];
    
    const dl = closestPairRec(points.slice(0, mid));
    const dr = closestPairRec(points.slice(mid));
    
    let d = Math.min(dl, dr);
    
    const strip = points.filter(p => Math.abs(p[0] - midPoint[0]) < d);
    strip.sort((a, b) => a[1] - b[1]);
    
    for (let i = 0; i < strip.length; i++) {
        for (let j = i + 1; j < strip.length && (strip[j][1] - strip[i][1]) < d; j++) {
            d = Math.min(d, distance(strip[i], strip[j]));
        }
    }
    
    return d;
}

function bruteForceClosest(points) {
    let min = Infinity;
    for (let i = 0; i < points.length; i++) {
        for (let j = i + 1; j < points.length; j++) {
            min = Math.min(min, distance(points[i], points[j]));
        }
    }
    return min;
}

function distance(p1, p2) {
    return Math.sqrt(Math.pow(p1[0] - p2[0], 2) + Math.pow(p1[1] - p2[1], 2));
}

console.log("Day 51 - Geometry Algorithms");
