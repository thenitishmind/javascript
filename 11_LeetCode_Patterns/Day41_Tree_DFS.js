// ==========================================
// DAY 41: TREE DFS PATTERNS
// ==========================================

class TreeNode {
    constructor(val) {
        this.val = val;
        this.left = null;
        this.right = null;
    }
}

// Project 1: Path Sum
function hasPathSum(root, targetSum) {
    if (!root) return false;
    if (!root.left && !root.right) {
        return root.val === targetSum;
    }
    return hasPathSum(root.left, targetSum - root.val) ||
           hasPathSum(root.right, targetSum - root.val);
}

// Project 2: Path Sum II (All paths)
function pathSum(root, targetSum) {
    const result = [];
    
    function dfs(node, sum, path) {
        if (!node) return;
        
        path.push(node.val);
        
        if (!node.left && !node.right && sum + node.val === targetSum) {
            result.push([...path]);
        }
        
        dfs(node.left, sum + node.val, path);
        dfs(node.right, sum + node.val, path);
        
        path.pop();
    }
    
    dfs(root, 0, []);
    return result;
}

// Project 3: Sum Root to Leaf Numbers
function sumNumbers(root) {
    let total = 0;
    
    function dfs(node, currentSum) {
        if (!node) return;
        
        currentSum = currentSum * 10 + node.val;
        
        if (!node.left && !node.right) {
            total += currentSum;
            return;
        }
        
        dfs(node.left, currentSum);
        dfs(node.right, currentSum);
    }
    
    dfs(root, 0);
    return total;
}

// Project 4: Binary Tree Paths
function binaryTreePaths(root) {
    const result = [];
    
    function dfs(node, path) {
        if (!node) return;
        
        path += node.val.toString();
        
        if (!node.left && !node.right) {
            result.push(path);
            return;
        }
        
        path += '->';
        dfs(node.left, path);
        dfs(node.right, path);
    }
    
    dfs(root, '');
    return result;
}

console.log("Day 41 - Tree DFS Patterns");
