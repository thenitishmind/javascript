// ==========================================
// DAY 12: GRAPH DSA PROGRAMS - BASICS
// ==========================================

// Program 1: Graph Implementation (Adjacency List)
class Graph {
    constructor(vertices) {
        this.vertices = vertices;
        this.adjList = new Map();
        
        for (let i = 0; i < vertices; i++) {
            this.adjList.set(i, []);
        }
    }
    
    // Add edge (undirected)
    addEdge(u, v) {
        this.adjList.get(u).push(v);
        this.adjList.get(v).push(u);
    }
    
    // Add directed edge
    addDirectedEdge(u, v) {
        this.adjList.get(u).push(v);
    }
    
    // Print graph
    printGraph() {
        for (let [vertex, neighbors] of this.adjList) {
            console.log(`${vertex} -> ${neighbors.join(', ')}`);
        }
    }
    
    // Program 2: BFS (Breadth First Search)
    bfs(start) {
        const visited = new Set();
        const queue = [start];
        const result = [];
        visited.add(start);
        
        while (queue.length > 0) {
            const vertex = queue.shift();
            result.push(vertex);
            
            for (let neighbor of this.adjList.get(vertex)) {
                if (!visited.has(neighbor)) {
                    visited.add(neighbor);
                    queue.push(neighbor);
                }
            }
        }
        return result;
    }
    
    // Program 3: DFS (Depth First Search)
    dfs(start) {
        const visited = new Set();
        const result = [];
        
        const dfsHelper = (vertex) => {
            visited.add(vertex);
            result.push(vertex);
            
            for (let neighbor of this.adjList.get(vertex)) {
                if (!visited.has(neighbor)) {
                    dfsHelper(neighbor);
                }
            }
        };
        
        dfsHelper(start);
        return result;
    }
    
    // Program 4: DFS Iterative
    dfsIterative(start) {
        const visited = new Set();
        const stack = [start];
        const result = [];
        
        while (stack.length > 0) {
            const vertex = stack.pop();
            if (!visited.has(vertex)) {
                visited.add(vertex);
                result.push(vertex);
                
                for (let neighbor of this.adjList.get(vertex)) {
                    if (!visited.has(neighbor)) {
                        stack.push(neighbor);
                    }
                }
            }
        }
        return result;
    }
    
    // Program 5: Check if Graph is Connected
    isConnected() {
        if (this.vertices === 0) return true;
        const visited = new Set();
        this.dfsHelper(0, visited);
        return visited.size === this.vertices;
    }
    
    dfsHelper(vertex, visited) {
        visited.add(vertex);
        for (let neighbor of this.adjList.get(vertex)) {
            if (!visited.has(neighbor)) {
                this.dfsHelper(neighbor, visited);
            }
        }
    }
    
    // Program 6: Count Connected Components
    countConnectedComponents() {
        const visited = new Set();
        let count = 0;
        
        for (let vertex = 0; vertex < this.vertices; vertex++) {
            if (!visited.has(vertex)) {
                this.dfsHelper(vertex, visited);
                count++;
            }
        }
        return count;
    }
    
    // Program 7: Detect Cycle in Undirected Graph
    hasCycle() {
        const visited = new Set();
        
        for (let vertex = 0; vertex < this.vertices; vertex++) {
            if (!visited.has(vertex)) {
                if (this.hasCycleHelper(vertex, -1, visited)) {
                    return true;
                }
            }
        }
        return false;
    }
    
    hasCycleHelper(vertex, parent, visited) {
        visited.add(vertex);
        
        for (let neighbor of this.adjList.get(vertex)) {
            if (!visited.has(neighbor)) {
                if (this.hasCycleHelper(neighbor, vertex, visited)) {
                    return true;
                }
            } else if (neighbor !== parent) {
                return true;
            }
        }
        return false;
    }
    
    // Program 8: Detect Cycle in Directed Graph
    hasCycleDirected() {
        const white = new Set(); // Unvisited
        const gray = new Set();  // Visiting
        const black = new Set(); // Visited
        
        for (let i = 0; i < this.vertices; i++) {
            white.add(i);
        }
        
        while (white.size > 0) {
            const vertex = white.values().next().value;
            if (this.hasCycleDirectedHelper(vertex, white, gray, black)) {
                return true;
            }
        }
        return false;
    }
    
    hasCycleDirectedHelper(vertex, white, gray, black) {
        white.delete(vertex);
        gray.add(vertex);
        
        for (let neighbor of this.adjList.get(vertex)) {
            if (black.has(neighbor)) continue;
            if (gray.has(neighbor)) return true;
            if (this.hasCycleDirectedHelper(neighbor, white, gray, black)) {
                return true;
            }
        }
        
        gray.delete(vertex);
        black.add(vertex);
        return false;
    }
    
    // Program 9: Topological Sort (DFS)
    topologicalSort() {
        const visited = new Set();
        const stack = [];
        
        for (let vertex = 0; vertex < this.vertices; vertex++) {
            if (!visited.has(vertex)) {
                this.topologicalSortHelper(vertex, visited, stack);
            }
        }
        
        return stack.reverse();
    }
    
    topologicalSortHelper(vertex, visited, stack) {
        visited.add(vertex);
        
        for (let neighbor of this.adjList.get(vertex)) {
            if (!visited.has(neighbor)) {
                this.topologicalSortHelper(neighbor, visited, stack);
            }
        }
        stack.push(vertex);
    }
    
    // Program 10: Shortest Path (Unweighted Graph - BFS)
    shortestPath(start, end) {
        const visited = new Set();
        const queue = [[start, [start]]];
        visited.add(start);
        
        while (queue.length > 0) {
            const [vertex, path] = queue.shift();
            
            if (vertex === end) {
                return path;
            }
            
            for (let neighbor of this.adjList.get(vertex)) {
                if (!visited.has(neighbor)) {
                    visited.add(neighbor);
                    queue.push([neighbor, [...path, neighbor]]);
                }
            }
        }
        return null;
    }
}

// Program 11: Graph using Adjacency Matrix
class GraphMatrix {
    constructor(vertices) {
        this.vertices = vertices;
        this.matrix = Array(vertices).fill().map(() => Array(vertices).fill(0));
    }
    
    addEdge(u, v) {
        this.matrix[u][v] = 1;
        this.matrix[v][u] = 1; // For undirected
    }
    
    hasEdge(u, v) {
        return this.matrix[u][v] === 1;
    }
}

// Test cases
console.log("Day 12 - Graph Basics:");
const g = new Graph(5);
g.addEdge(0, 1);
g.addEdge(0, 2);
g.addEdge(1, 3);
g.addEdge(2, 4);

console.log("BFS from 0:", g.bfs(0));
console.log("DFS from 0:", g.dfs(0));
console.log("DFS Iterative:", g.dfsIterative(0));
console.log("Is Connected:", g.isConnected());
console.log("Connected Components:", g.countConnectedComponents());
console.log("Has Cycle:", g.hasCycle());
console.log("Shortest Path (0 to 4):", g.shortestPath(0, 4));
