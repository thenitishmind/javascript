// ==========================================
// DAY 47: UNION-FIND (DISJOINT SET)
// ==========================================

// Project 1: Union-Find Implementation
class UnionFind {
    constructor(n) {
        this.parent = Array(n).fill().map((_, i) => i);
        this.rank = Array(n).fill(0);
        this.components = n;
    }
    
    find(x) {
        if (this.parent[x] !== x) {
            this.parent[x] = this.find(this.parent[x]);
        }
        return this.parent[x];
    }
    
    union(x, y) {
        const rootX = this.find(x);
        const rootY = this.find(y);
        
        if (rootX === rootY) return false;
        
        if (this.rank[rootX] < this.rank[rootY]) {
            this.parent[rootX] = rootY;
        } else if (this.rank[rootX] > this.rank[rootY]) {
            this.parent[rootY] = rootX;
        } else {
            this.parent[rootY] = rootX;
            this.rank[rootX]++;
        }
        
        this.components--;
        return true;
    }
    
    connected(x, y) {
        return this.find(x) === this.find(y);
    }
}

// Project 2: Number of Islands (Union-Find)
function numIslandsUF(grid) {
    if (grid.length === 0) return 0;
    
    const m = grid.length;
    const n = grid[0].length;
    const uf = new UnionFind(m * n);
    const directions = [[0, 1], [1, 0]];
    
    let count = 0;
    
    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            if (grid[i][j] === '1') {
                count++;
                for (let [dx, dy] of directions) {
                    const ni = i + dx;
                    const nj = j + dy;
                    if (ni < m && nj < n && grid[ni][nj] === '1') {
                        const id1 = i * n + j;
                        const id2 = ni * n + nj;
                        if (!uf.connected(id1, id2)) {
                            uf.union(id1, id2);
                            count--;
                        }
                    }
                }
            }
        }
    }
    
    return count;
}

// Project 3: Redundant Connection
function findRedundantConnection(edges) {
    const uf = new UnionFind(edges.length + 1);
    
    for (let [u, v] of edges) {
        if (uf.connected(u, v)) {
            return [u, v];
        }
        uf.union(u, v);
    }
    
    return [];
}

console.log("Day 47 - Union-Find");
