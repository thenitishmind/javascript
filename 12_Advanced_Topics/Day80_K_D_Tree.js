// ==========================================
// DAY 80: K-D TREE
// ==========================================

// Project: K-D Tree Implementation
class KDNode {
    constructor(point, depth = 0) {
        this.point = point;
        this.left = null;
        this.right = null;
        this.depth = depth;
    }
}

class KDTree {
    constructor(points) {
        this.root = this.buildTree(points);
    }
    
    buildTree(points, depth = 0) {
        if (points.length === 0) return null;
        
        const k = points[0].length;
        const axis = depth % k;
        
        points.sort((a, b) => a[axis] - b[axis]);
        const median = Math.floor(points.length / 2);
        
        const node = new KDNode(points[median], depth);
        node.left = this.buildTree(points.slice(0, median), depth + 1);
        node.right = this.buildTree(points.slice(median + 1), depth + 1);
        
        return node;
    }
    
    nearestNeighbor(queryPoint) {
        let best = null;
        let bestDistance = Infinity;
        
        this._search(this.root, queryPoint, best, bestDistance);
        
        return best;
    }
    
    _search(node, queryPoint, best, bestDistance) {
        if (!node) return;
        
        const distance = this.distance(node.point, queryPoint);
        if (distance < bestDistance) {
            best = node.point;
            bestDistance = distance;
        }
        
        const axis = node.depth % queryPoint.length;
        const diff = queryPoint[axis] - node.point[axis];
        
        const near = diff < 0 ? node.left : node.right;
        const far = diff < 0 ? node.right : node.left;
        
        this._search(near, queryPoint, best, bestDistance);
        
        if (diff * diff < bestDistance) {
            this._search(far, queryPoint, best, bestDistance);
        }
    }
    
    distance(p1, p2) {
        let sum = 0;
        for (let i = 0; i < p1.length; i++) {
            sum += Math.pow(p1[i] - p2[i], 2);
        }
        return Math.sqrt(sum);
    }
}

console.log("Day 80 - K-D Tree");
