# JavaScript Data Structures & Algorithms Interview Questions

## Table of Contents
- [Easy Level Questions](#easy-level-questions)
- [Medium Level Questions](#medium-level-questions)
- [Hard Level Questions](#hard-level-questions)

---

## Easy Level Questions

### 1. Array Manipulation - Two Sum Problem

**Question:** Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to target.

**Example:**
```
Input: nums = [2,7,11,15], target = 9
Output: [0,1]
Explanation: Because nums[0] + nums[1] == 9, we return [0, 1].
```

**Answer:**
```javascript
function twoSum(nums, target) {
    const map = new Map();
    
    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];
        
        if (map.has(complement)) {
            return [map.get(complement), i];
        }
        
        map.set(nums[i], i);
    }
    
    return [];
}
```

**Explanation:**
- **Time Complexity:** O(n) - We traverse the array once
- **Space Complexity:** O(n) - Hash map can store up to n elements
- **Approach:** Use a hash map to store visited numbers and their indices. For each number, check if its complement (target - current number) exists in the map.

---

### 2. String Manipulation - Valid Palindrome

**Question:** A phrase is a palindrome if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward.

**Example:**
```
Input: s = "A man, a plan, a canal: Panama"
Output: true
Explanation: "amanaplanacanalpanama" is a palindrome.
```

**Answer:**
```javascript
function isPalindrome(s) {
    // Clean the string: lowercase and keep only alphanumeric
    const cleaned = s.toLowerCase().replace(/[^a-z0-9]/g, '');
    
    let left = 0;
    let right = cleaned.length - 1;
    
    while (left < right) {
        if (cleaned[left] !== cleaned[right]) {
            return false;
        }
        left++;
        right--;
    }
    
    return true;
}
```

**Explanation:**
- **Time Complexity:** O(n) - Single pass through the string
- **Space Complexity:** O(n) - For the cleaned string
- **Approach:** Clean the string first, then use two pointers from both ends moving towards center.

---

### 3. Linked List - Reverse a Linked List

**Question:** Given the head of a singly linked list, reverse the list, and return the reversed list.

**Answer:**
```javascript
class ListNode {
    constructor(val = 0, next = null) {
        this.val = val;
        this.next = next;
    }
}

function reverseList(head) {
    let prev = null;
    let current = head;
    
    while (current !== null) {
        let nextNode = current.next;
        current.next = prev;
        prev = current;
        current = nextNode;
    }
    
    return prev;
}
```

**Explanation:**
- **Time Complexity:** O(n) - Visit each node once
- **Space Complexity:** O(1) - Only use constant extra space
- **Approach:** Use three pointers (prev, current, next) to iteratively reverse the links between nodes.

---

## Medium Level Questions

### 1. Binary Tree - Level Order Traversal

**Question:** Given the root of a binary tree, return the level order traversal of its nodes' values (i.e., from left to right, level by level).

**Example:**
```
Input: root = [3,9,20,null,null,15,7]
Output: [[3],[9,20],[15,7]]
```

**Answer:**
```javascript
class TreeNode {
    constructor(val = 0, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

function levelOrder(root) {
    if (!root) return [];
    
    const result = [];
    const queue = [root];
    
    while (queue.length > 0) {
        const levelSize = queue.length;
        const currentLevel = [];
        
        for (let i = 0; i < levelSize; i++) {
            const node = queue.shift();
            currentLevel.push(node.val);
            
            if (node.left) queue.push(node.left);
            if (node.right) queue.push(node.right);
        }
        
        result.push(currentLevel);
    }
    
    return result;
}
```

**Explanation:**
- **Time Complexity:** O(n) - Visit each node once
- **Space Complexity:** O(w) - Where w is the maximum width of the tree
- **Approach:** Use BFS with a queue. Process nodes level by level by tracking the number of nodes at each level.

---

### 2. Dynamic Programming - Longest Increasing Subsequence

**Question:** Given an integer array `nums`, return the length of the longest strictly increasing subsequence.

**Example:**
```
Input: nums = [10,22,9,33,21,50,41,60]
Output: 5
Explanation: The longest increasing subsequence is [10,22,33,50,60].
```

**Answer:**
```javascript
function lengthOfLIS(nums) {
    if (nums.length === 0) return 0;
    
    const dp = new Array(nums.length).fill(1);
    
    for (let i = 1; i < nums.length; i++) {
        for (let j = 0; j < i; j++) {
            if (nums[j] < nums[i]) {
                dp[i] = Math.max(dp[i], dp[j] + 1);
            }
        }
    }
    
    return Math.max(...dp);
}

// Optimized O(n log n) solution
function lengthOfLISOptimized(nums) {
    const tails = [];
    
    for (const num of nums) {
        let left = 0, right = tails.length;
        
        // Binary search for the position to insert/update
        while (left < right) {
            const mid = Math.floor((left + right) / 2);
            if (tails[mid] < num) {
                left = mid + 1;
            } else {
                right = mid;
            }
        }
        
        if (left === tails.length) {
            tails.push(num);
        } else {
            tails[left] = num;
        }
    }
    
    return tails.length;
}
```

**Explanation:**
- **Basic DP Approach:**
  - **Time Complexity:** O(n²)
  - **Space Complexity:** O(n)
- **Optimized Approach:**
  - **Time Complexity:** O(n log n)
  - **Space Complexity:** O(n)
- **Approach:** Use binary search to maintain a sorted array of smallest tail elements for all increasing subsequences of different lengths.

---

### 3. Graph Algorithm - Course Schedule (Topological Sort)

**Question:** There are a total of `numCourses` courses you have to take, labeled from 0 to `numCourses - 1`. You are given an array `prerequisites` where `prerequisites[i] = [ai, bi]` indicates that you must take course `bi` first if you want to take course `ai`. Return true if you can finish all courses.

**Answer:**
```javascript
function canFinish(numCourses, prerequisites) {
    // Build adjacency list and indegree array
    const graph = Array.from({ length: numCourses }, () => []);
    const indegree = new Array(numCourses).fill(0);
    
    // Build the graph
    for (const [course, prereq] of prerequisites) {
        graph[prereq].push(course);
        indegree[course]++;
    }
    
    // Initialize queue with courses having no prerequisites
    const queue = [];
    for (let i = 0; i < numCourses; i++) {
        if (indegree[i] === 0) {
            queue.push(i);
        }
    }
    
    let completed = 0;
    
    while (queue.length > 0) {
        const course = queue.shift();
        completed++;
        
        // Process all courses that depend on this course
        for (const nextCourse of graph[course]) {
            indegree[nextCourse]--;
            if (indegree[nextCourse] === 0) {
                queue.push(nextCourse);
            }
        }
    }
    
    return completed === numCourses;
}
```

**Explanation:**
- **Time Complexity:** O(V + E) - Where V is number of courses and E is prerequisites
- **Space Complexity:** O(V + E) - For the graph and indegree array
- **Approach:** Use Kahn's algorithm for topological sorting. If we can process all courses, there's no cycle.

---

## Hard Level Questions

### 1. Advanced Tree - Serialize and Deserialize Binary Tree

**Question:** Design an algorithm to serialize and deserialize a binary tree. Serialization is the process of converting a tree to a string, and deserialization is reconstructing the tree from the string.

**Answer:**
```javascript
class TreeNode {
    constructor(val = 0, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

class Codec {
    // Serialize using preorder traversal
    serialize(root) {
        const result = [];
        
        function preorder(node) {
            if (!node) {
                result.push('null');
                return;
            }
            
            result.push(node.val.toString());
            preorder(node.left);
            preorder(node.right);
        }
        
        preorder(root);
        return result.join(',');
    }
    
    // Deserialize using preorder traversal
    deserialize(data) {
        const values = data.split(',');
        let index = 0;
        
        function buildTree() {
            if (index >= values.length || values[index] === 'null') {
                index++;
                return null;
            }
            
            const node = new TreeNode(parseInt(values[index]));
            index++;
            
            node.left = buildTree();
            node.right = buildTree();
            
            return node;
        }
        
        return buildTree();
    }
}
```

**Explanation:**
- **Time Complexity:** O(n) for both serialize and deserialize
- **Space Complexity:** O(n) for the serialized string and recursion stack
- **Approach:** Use preorder traversal for both operations. Include null markers to handle missing nodes.

---

### 2. Advanced Dynamic Programming - Edit Distance

**Question:** Given two strings `word1` and `word2`, return the minimum number of operations required to convert `word1` to `word2`. You can insert, delete, or replace a character.

**Example:**
```
Input: word1 = "horse", word2 = "ros"
Output: 3
Explanation: 
horse -> rorse (replace 'h' with 'r')
rorse -> rose (remove 'r')
rose -> ros (remove 'e')
```

**Answer:**
```javascript
function minDistance(word1, word2) {
    const m = word1.length;
    const n = word2.length;
    
    // dp[i][j] represents min operations to convert word1[0...i-1] to word2[0...j-1]
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    
    // Initialize base cases
    for (let i = 0; i <= m; i++) {
        dp[i][0] = i; // Delete all characters from word1
    }
    
    for (let j = 0; j <= n; j++) {
        dp[0][j] = j; // Insert all characters to match word2
    }
    
    // Fill the DP table
    for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {
            if (word1[i - 1] === word2[j - 1]) {
                dp[i][j] = dp[i - 1][j - 1]; // No operation needed
            } else {
                dp[i][j] = 1 + Math.min(
                    dp[i - 1][j],     // Delete from word1
                    dp[i][j - 1],     // Insert into word1
                    dp[i - 1][j - 1]  // Replace in word1
                );
            }
        }
    }
    
    return dp[m][n];
}

// Space optimized version
function minDistanceOptimized(word1, word2) {
    const m = word1.length;
    const n = word2.length;
    
    let prev = new Array(n + 1);
    let curr = new Array(n + 1);
    
    // Initialize first row
    for (let j = 0; j <= n; j++) {
        prev[j] = j;
    }
    
    for (let i = 1; i <= m; i++) {
        curr[0] = i;
        
        for (let j = 1; j <= n; j++) {
            if (word1[i - 1] === word2[j - 1]) {
                curr[j] = prev[j - 1];
            } else {
                curr[j] = 1 + Math.min(prev[j], curr[j - 1], prev[j - 1]);
            }
        }
        
        [prev, curr] = [curr, prev];
    }
    
    return prev[n];
}
```

**Explanation:**
- **Time Complexity:** O(m × n) - Where m and n are lengths of the strings
- **Space Complexity:** O(m × n) for basic version, O(min(m, n)) for optimized
- **Approach:** Use 2D DP where each cell represents minimum operations to transform substrings. Consider three operations: insert, delete, replace.

---

### 3. Advanced Graph - Word Ladder II

**Question:** Given two words, `beginWord` and `endWord`, and a dictionary `wordList`, return all the shortest transformation sequences from `beginWord` to `endWord`.

**Example:**
```
Input: beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log","cog"]
Output: [["hit","hot","dot","dog","cog"],["hit","hot","lot","log","cog"]]
```

**Answer:**
```javascript
function findLadders(beginWord, endWord, wordList) {
    const wordSet = new Set(wordList);
    if (!wordSet.has(endWord)) return [];
    
    // BFS to find shortest distance and build parent relationships
    const visited = new Set([beginWord]);
    const queue = [beginWord];
    const parents = new Map();
    let found = false;
    
    while (queue.length > 0 && !found) {
        const levelSize = queue.length;
        const levelVisited = new Set();
        
        for (let i = 0; i < levelSize; i++) {
            const word = queue.shift();
            
            // Try all possible one-character changes
            for (let j = 0; j < word.length; j++) {
                const chars = word.split('');
                
                for (let c = 97; c <= 122; c++) { // 'a' to 'z'
                    const char = String.fromCharCode(c);
                    if (char === chars[j]) continue;
                    
                    chars[j] = char;
                    const newWord = chars.join('');
                    
                    if (newWord === endWord) found = true;
                    
                    if (wordSet.has(newWord) && !visited.has(newWord)) {
                        if (!levelVisited.has(newWord)) {
                            levelVisited.add(newWord);
                            queue.push(newWord);
                        }
                        
                        if (!parents.has(newWord)) {
                            parents.set(newWord, []);
                        }
                        parents.get(newWord).push(word);
                    }
                }
            }
        }
        
        // Mark all words found in this level as visited
        for (const word of levelVisited) {
            visited.add(word);
        }
    }
    
    // DFS to build all paths
    const result = [];
    
    function dfs(word, path) {
        if (word === beginWord) {
            result.push([beginWord, ...path.reverse()]);
            path.reverse(); // Restore for backtracking
            return;
        }
        
        if (parents.has(word)) {
            for (const parent of parents.get(word)) {
                path.push(parent);
                dfs(parent, path);
                path.pop();
            }
        }
    }
    
    if (found) {
        dfs(endWord, [endWord]);
    }
    
    return result;
}
```

**Explanation:**
- **Time Complexity:** O(M² × N) - Where M is word length and N is number of words
- **Space Complexity:** O(M × N) - For storing parent relationships and visited sets
- **Approach:** 
  1. Use BFS to find shortest distance and build parent-child relationships
  2. Use DFS to reconstruct all shortest paths from endWord to beginWord
  3. Process level by level in BFS to ensure we find all shortest paths

---

## Key Interview Tips

### 1. **Problem-Solving Approach**
- Always clarify the problem and ask questions
- Start with a brute force solution, then optimize
- Think about edge cases
- Consider time and space complexity

### 2. **Communication**
- Explain your thought process clearly
- Walk through examples
- Discuss trade-offs between different approaches

### 3. **Testing**
- Test with the given examples
- Consider edge cases (empty inputs, single elements, etc.)
- Verify your solution with different scenarios

### 4. **Common Patterns to Master**
- **Two Pointers:** For array/string problems
- **Sliding Window:** For substring/subarray problems
- **BFS/DFS:** For tree/graph traversal
- **Dynamic Programming:** For optimization problems
- **Binary Search:** For sorted array problems
- **Hash Maps:** For frequency counting and lookups

### 5. **Time Complexity Quick Reference**
- **O(1):** Hash map operations, array access
- **O(log n):** Binary search, balanced tree operations
- **O(n):** Linear search, single pass through data
- **O(n log n):** Efficient sorting algorithms
- **O(n²):** Nested loops, comparison-based algorithms
- **O(2ⁿ):** Recursive algorithms with multiple branches

Remember: Practice regularly, understand the underlying concepts, and focus on writing clean, readable code!