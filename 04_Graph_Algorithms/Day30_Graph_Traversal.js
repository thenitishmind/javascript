// ==========================================
// DAY 30: GRAPH TRAVERSAL - PROJECT SET 1
// ==========================================

// Project 1: Clone Graph
class GraphNode {
    constructor(val, neighbors = []) {
        this.val = val;
        this.neighbors = neighbors;
    }
}

function cloneGraph(node) {
    if (!node) return null;
    
    const map = new Map();
    
    function clone(current) {
        if (map.has(current.val)) {
            return map.get(current.val);
        }
        
        const cloned = new GraphNode(current.val);
        map.set(current.val, cloned);
        
        for (let neighbor of current.neighbors) {
            cloned.neighbors.push(clone(neighbor));
        }
        
        return cloned;
    }
    
    return clone(node);
}

// Project 2: Course Schedule (Detect Cycle)
function canFinish(numCourses, prerequisites) {
    const graph = Array(numCourses).fill().map(() => []);
    const visited = new Array(numCourses).fill(0); // 0: unvisited, 1: visiting, 2: visited
    
    for (let [course, prereq] of prerequisites) {
        graph[prereq].push(course);
    }
    
    function hasCycle(course) {
        if (visited[course] === 1) return true; // Cycle detected
        if (visited[course] === 2) return false; // Already processed
        
        visited[course] = 1; // Mark as visiting
        
        for (let neighbor of graph[course]) {
            if (hasCycle(neighbor)) return true;
        }
        
        visited[course] = 2; // Mark as visited
        return false;
    }
    
    for (let i = 0; i < numCourses; i++) {
        if (visited[i] === 0 && hasCycle(i)) {
            return false;
        }
    }
    
    return true;
}

// Project 3: Course Schedule II (Topological Sort)
function findOrder(numCourses, prerequisites) {
    const graph = Array(numCourses).fill().map(() => []);
    const inDegree = new Array(numCourses).fill(0);
    
    for (let [course, prereq] of prerequisites) {
        graph[prereq].push(course);
        inDegree[course]++;
    }
    
    const queue = [];
    for (let i = 0; i < numCourses; i++) {
        if (inDegree[i] === 0) {
            queue.push(i);
        }
    }
    
    const result = [];
    while (queue.length > 0) {
        const course = queue.shift();
        result.push(course);
        
        for (let neighbor of graph[course]) {
            inDegree[neighbor]--;
            if (inDegree[neighbor] === 0) {
                queue.push(neighbor);
            }
        }
    }
    
    return result.length === numCourses ? result : [];
}

// Project 4: Word Ladder
function ladderLength(beginWord, endWord, wordList) {
    const wordSet = new Set(wordList);
    if (!wordSet.has(endWord)) return 0;
    
    const queue = [[beginWord, 1]];
    const visited = new Set([beginWord]);
    
    while (queue.length > 0) {
        const [word, steps] = queue.shift();
        
        if (word === endWord) return steps;
        
        for (let i = 0; i < word.length; i++) {
            for (let c = 'a'.charCodeAt(0); c <= 'z'.charCodeAt(0); c++) {
                const newWord = word.slice(0, i) + String.fromCharCode(c) + word.slice(i + 1);
                
                if (wordSet.has(newWord) && !visited.has(newWord)) {
                    visited.add(newWord);
                    queue.push([newWord, steps + 1]);
                }
            }
        }
    }
    
    return 0;
}

// Project 5: Surrounded Regions
function solve(board) {
    if (board.length === 0) return;
    
    const m = board.length;
    const n = board[0].length;
    
    function dfs(i, j) {
        if (i < 0 || i >= m || j < 0 || j >= n || board[i][j] !== 'O') {
            return;
        }
        
        board[i][j] = 'T';
        dfs(i + 1, j);
        dfs(i - 1, j);
        dfs(i, j + 1);
        dfs(i, j - 1);
    }
    
    // Mark border O's
    for (let i = 0; i < m; i++) {
        dfs(i, 0);
        dfs(i, n - 1);
    }
    for (let j = 0; j < n; j++) {
        dfs(0, j);
        dfs(m - 1, j);
    }
    
    // Convert O to X and T back to O
    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            if (board[i][j] === 'O') {
                board[i][j] = 'X';
            } else if (board[i][j] === 'T') {
                board[i][j] = 'O';
            }
        }
    }
    
    return board;
}

// Test cases
console.log("Day 30 - Graph Traversal:");
console.log("Can Finish Courses:", canFinish(2, [[1, 0]]));
console.log("Course Order:", findOrder(4, [[1, 0], [2, 0], [3, 1], [3, 2]]));
console.log("Word Ladder:", ladderLength("hit", "cog", ["hot", "dot", "dog", "lot", "log", "cog"]));
