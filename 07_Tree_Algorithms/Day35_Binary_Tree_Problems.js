// ==========================================
// DAY 35: BINARY TREE PROBLEMS
// ==========================================

class TreeNode {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

// Project 1: Binary Tree Maximum Path Sum
function maxPathSum(root) {
    let maxSum = -Infinity;
    
    function dfs(node) {
        if (!node) return 0;
        
        const left = Math.max(0, dfs(node.left));
        const right = Math.max(0, dfs(node.right));
        
        maxSum = Math.max(maxSum, node.val + left + right);
        
        return node.val + Math.max(left, right);
    }
    
    dfs(root);
    return maxSum;
}

// Project 2: Binary Tree Right Side View
function rightSideView(root) {
    if (!root) return [];
    
    const result = [];
    const queue = [root];
    
    while (queue.length > 0) {
        const levelSize = queue.length;
        result.push(queue[levelSize - 1].val);
        
        for (let i = 0; i < levelSize; i++) {
            const node = queue.shift();
            if (node.left) queue.push(node.left);
            if (node.right) queue.push(node.right);
        }
    }
    
    return result;
}

// Project 3: Binary Tree Level Order Traversal
function levelOrder(root) {
    if (!root) return [];
    
    const result = [];
    const queue = [root];
    
    while (queue.length > 0) {
        const level = [];
        const size = queue.length;
        
        for (let i = 0; i < size; i++) {
            const node = queue.shift();
            level.push(node.val);
            if (node.left) queue.push(node.left);
            if (node.right) queue.push(node.right);
        }
        
        result.push(level);
    }
    
    return result;
}

// Project 4: Validate Binary Search Tree
function isValidBST(root, min = -Infinity, max = Infinity) {
    if (!root) return true;
    
    if (root.val <= min || root.val >= max) return false;
    
    return isValidBST(root.left, min, root.val) &&
           isValidBST(root.right, root.val, max);
}

// Project 5: Flatten Binary Tree to Linked List
function flatten(root) {
    if (!root) return;
    
    flatten(root.left);
    flatten(root.right);
    
    const right = root.right;
    root.right = root.left;
    root.left = null;
    
    while (root.right) {
        root = root.right;
    }
    root.right = right;
}

console.log("Day 35 - Binary Tree Problems");
