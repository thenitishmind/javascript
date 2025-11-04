// ==========================================
// DAY 13: GRAPH ALGORITHMS
// ==========================================

class Graph {
    constructor(vertices) {
        this.vertices = vertices;
        this.adjList = new Map();
        for (let i = 0; i < vertices; i++) {
            this.adjList.set(i, []);
        }
    }
    
    addWeightedEdge(u, v, weight) {
        this.adjList.get(u).push({ node: v, weight });
        this.adjList.get(v).push({ node: u, weight });
    }
    
    addDirectedWeightedEdge(u, v, weight) {
        this.adjList.get(u).push({ node: v, weight });
    }
}

// Program 1: Dijkstra's Algorithm (Shortest Path)
function dijkstra(graph, start) {
    const distances = new Array(graph.vertices).fill(Infinity);
    const visited = new Set();
    distances[start] = 0;
    
    for (let i = 0; i < graph.vertices; i++) {
        let u = -1;
        for (let j = 0; j < graph.vertices; j++) {
            if (!visited.has(j) && (u === -1 || distances[j] < distances[u])) {
                u = j;
            }
        }
        
        if (distances[u] === Infinity) break;
        visited.add(u);
        
        for (let { node: v, weight } of graph.adjList.get(u)) {
            if (!visited.has(v) && distances[u] + weight < distances[v]) {
                distances[v] = distances[u] + weight;
            }
        }
    }
    
    return distances;
}

// Program 2: Bellman-Ford Algorithm
function bellmanFord(graph, start) {
    const distances = new Array(graph.vertices).fill(Infinity);
    distances[start] = 0;
    
    // Relax edges (V-1) times
    for (let i = 0; i < graph.vertices - 1; i++) {
        for (let u = 0; u < graph.vertices; u++) {
            for (let { node: v, weight } of graph.adjList.get(u)) {
                if (distances[u] !== Infinity && distances[u] + weight < distances[v]) {
                    distances[v] = distances[u] + weight;
                }
            }
        }
    }
    
    // Check for negative cycles
    for (let u = 0; u < graph.vertices; u++) {
        for (let { node: v, weight } of graph.adjList.get(u)) {
            if (distances[u] !== Infinity && distances[u] + weight < distances[v]) {
                return null; // Negative cycle detected
            }
        }
    }
    
    return distances;
}

// Program 3: Floyd-Warshall Algorithm (All Pairs Shortest Path)
function floydWarshall(graph) {
    const n = graph.vertices;
    const dist = Array(n).fill().map(() => Array(n).fill(Infinity));
    
    // Initialize distances
    for (let i = 0; i < n; i++) {
        dist[i][i] = 0;
        for (let { node: j, weight } of graph.adjList.get(i)) {
            dist[i][j] = weight;
        }
    }
    
    // Floyd-Warshall
    for (let k = 0; k < n; k++) {
        for (let i = 0; i < n; i++) {
            for (let j = 0; j < n; j++) {
                if (dist[i][k] !== Infinity && dist[k][j] !== Infinity) {
                    dist[i][j] = Math.min(dist[i][j], dist[i][k] + dist[k][j]);
                }
            }
        }
    }
    
    return dist;
}

// Program 4: Kruskal's Algorithm (MST)
class UnionFind {
    constructor(n) {
        this.parent = Array(n).fill().map((_, i) => i);
        this.rank = Array(n).fill(0);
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
        return true;
    }
}

function kruskal(graph, edges) {
    edges.sort((a, b) => a.weight - b.weight);
    const uf = new UnionFind(graph.vertices);
    const mst = [];
    
    for (let edge of edges) {
        if (uf.union(edge.u, edge.v)) {
            mst.push(edge);
            if (mst.length === graph.vertices - 1) break;
        }
    }
    
    return mst;
}

// Program 5: Prim's Algorithm (MST)
function prim(graph, start) {
    const mst = [];
    const visited = new Set();
    const minHeap = [[start, 0, -1]]; // [vertex, weight, parent]
    
    while (minHeap.length > 0 && mst.length < graph.vertices - 1) {
        minHeap.sort((a, b) => a[1] - b[1]);
        const [u, weight, parent] = minHeap.shift();
        
        if (visited.has(u)) continue;
        visited.add(u);
        
        if (parent !== -1) {
            mst.push({ u: parent, v: u, weight });
        }
        
        for (let { node: v, weight: w } of graph.adjList.get(u)) {
            if (!visited.has(v)) {
                minHeap.push([v, w, u]);
            }
        }
    }
    
    return mst;
}

// Program 6: Strongly Connected Components (Kosaraju's Algorithm)
function stronglyConnectedComponents(graph) {
    const visited = new Set();
    const stack = [];
    
    // First DFS to fill stack
    for (let i = 0; i < graph.vertices; i++) {
        if (!visited.has(i)) {
            dfs1(i, graph, visited, stack);
        }
    }
    
    // Reverse graph
    const reversedGraph = reverseGraph(graph);
    
    // Second DFS on reversed graph
    visited.clear();
    const scc = [];
    
    while (stack.length > 0) {
        const vertex = stack.pop();
        if (!visited.has(vertex)) {
            const component = [];
            dfs2(vertex, reversedGraph, visited, component);
            scc.push(component);
        }
    }
    
    return scc;
}

function dfs1(vertex, graph, visited, stack) {
    visited.add(vertex);
    for (let { node: neighbor } of graph.adjList.get(vertex)) {
        if (!visited.has(neighbor)) {
            dfs1(neighbor, graph, visited, stack);
        }
    }
    stack.push(vertex);
}

function dfs2(vertex, graph, visited, component) {
    visited.add(vertex);
    component.push(vertex);
    for (let { node: neighbor } of graph.adjList.get(vertex)) {
        if (!visited.has(neighbor)) {
            dfs2(neighbor, graph, visited, component);
        }
    }
}

function reverseGraph(graph) {
    const reversed = new Graph(graph.vertices);
    for (let u = 0; u < graph.vertices; u++) {
        for (let { node: v } of graph.adjList.get(u)) {
            reversed.addDirectedWeightedEdge(v, u, 1);
        }
    }
    return reversed;
}

// Program 7: Articulation Points (Tarjan's Algorithm)
function findArticulationPoints(graph) {
    const visited = new Set();
    const disc = new Array(graph.vertices).fill(-1);
    const low = new Array(graph.vertices).fill(-1);
    const parent = new Array(graph.vertices).fill(-1);
    const articulationPoints = new Set();
    let time = 0;
    
    function dfs(u) {
        visited.add(u);
        disc[u] = low[u] = time++;
        let children = 0;
        
        for (let { node: v } of graph.adjList.get(u)) {
            if (!visited.has(v)) {
                children++;
                parent[v] = u;
                dfs(v);
                
                low[u] = Math.min(low[u], low[v]);
                
                if (parent[u] === -1 && children > 1) {
                    articulationPoints.add(u);
                }
                if (parent[u] !== -1 && low[v] >= disc[u]) {
                    articulationPoints.add(u);
                }
            } else if (v !== parent[u]) {
                low[u] = Math.min(low[u], disc[v]);
            }
        }
    }
    
    for (let i = 0; i < graph.vertices; i++) {
        if (!visited.has(i)) {
            dfs(i);
        }
    }
    
    return Array.from(articulationPoints);
}

// Program 8: Bridges in Graph
function findBridges(graph) {
    const visited = new Set();
    const disc = new Array(graph.vertices).fill(-1);
    const low = new Array(graph.vertices).fill(-1);
    const parent = new Array(graph.vertices).fill(-1);
    const bridges = [];
    let time = 0;
    
    function dfs(u) {
        visited.add(u);
        disc[u] = low[u] = time++;
        
        for (let { node: v } of graph.adjList.get(u)) {
            if (!visited.has(v)) {
                parent[v] = u;
                dfs(v);
                
                low[u] = Math.min(low[u], low[v]);
                
                if (low[v] > disc[u]) {
                    bridges.push([u, v]);
                }
            } else if (v !== parent[u]) {
                low[u] = Math.min(low[u], disc[v]);
            }
        }
    }
    
    for (let i = 0; i < graph.vertices; i++) {
        if (!visited.has(i)) {
            dfs(i);
        }
    }
    
    return bridges;
}

// Test cases
console.log("Day 13 - Graph Algorithms:");
const weightedGraph = new Graph(4);
weightedGraph.addWeightedEdge(0, 1, 4);
weightedGraph.addWeightedEdge(0, 2, 5);
weightedGraph.addWeightedEdge(1, 2, 2);
weightedGraph.addWeightedEdge(1, 3, 6);
weightedGraph.addWeightedEdge(2, 3, 3);

console.log("Dijkstra from 0:", dijkstra(weightedGraph, 0));
