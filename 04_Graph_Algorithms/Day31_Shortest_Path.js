// ==========================================
// DAY 31: SHORTEST PATH ALGORITHMS
// ==========================================

// Project 1: Network Delay Time (Dijkstra)
function networkDelayTime(times, n, k) {
    const graph = Array(n + 1).fill().map(() => []);
    for (let [u, v, w] of times) {
        graph[u].push([v, w]);
    }
    
    const distances = new Array(n + 1).fill(Infinity);
    distances[k] = 0;
    const visited = new Set();
    
    for (let i = 0; i < n; i++) {
        let u = -1;
        for (let j = 1; j <= n; j++) {
            if (!visited.has(j) && (u === -1 || distances[j] < distances[u])) {
                u = j;
            }
        }
        
        if (distances[u] === Infinity) break;
        visited.add(u);
        
        for (let [v, w] of graph[u]) {
            if (distances[u] + w < distances[v]) {
                distances[v] = distances[u] + w;
            }
        }
    }
    
    const maxTime = Math.max(...distances.slice(1));
    return maxTime === Infinity ? -1 : maxTime;
}

// Project 2: Cheapest Flights (Bellman-Ford variation)
function findCheapestPrice(n, flights, src, dst, k) {
    let prices = new Array(n).fill(Infinity);
    prices[src] = 0;
    
    for (let i = 0; i <= k; i++) {
        const tempPrices = [...prices];
        
        for (let [from, to, price] of flights) {
            if (prices[from] === Infinity) continue;
            if (prices[from] + price < tempPrices[to]) {
                tempPrices[to] = prices[from] + price;
            }
        }
        
        prices = tempPrices;
    }
    
    return prices[dst] === Infinity ? -1 : prices[dst];
}

// Project 3: Path With Minimum Effort
function minimumEffortPath(heights) {
    const m = heights.length;
    const n = heights[0].length;
    const directions = [[0, 1], [1, 0], [0, -1], [-1, 0]];
    
    const effort = Array(m).fill().map(() => Array(n).fill(Infinity));
    effort[0][0] = 0;
    
    const queue = [[0, 0, 0]];
    
    while (queue.length > 0) {
        queue.sort((a, b) => a[2] - b[2]);
        const [i, j, currentEffort] = queue.shift();
        
        if (i === m - 1 && j === n - 1) return currentEffort;
        
        for (let [dx, dy] of directions) {
            const ni = i + dx;
            const nj = j + dy;
            
            if (ni >= 0 && ni < m && nj >= 0 && nj < n) {
                const newEffort = Math.max(currentEffort, Math.abs(heights[i][j] - heights[ni][nj]));
                
                if (newEffort < effort[ni][nj]) {
                    effort[ni][nj] = newEffort;
                    queue.push([ni, nj, newEffort]);
                }
            }
        }
    }
    
    return 0;
}

console.log("Day 31 - Shortest Path Algorithms");
