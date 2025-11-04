// ==========================================
// DAY 9: TREE DSA PROGRAMS - BASICS
// ==========================================

// TreeNode class
class TreeNode {
    constructor(data) {
        this.data = data;
        this.left = null;
        this.right = null;
    }
}

// Program 1: Binary Tree Implementation
class BinaryTree {
    constructor() {
        this.root = null;
    }
    
    // Insert node
    insert(data) {
        this.root = this._insertRecursive(this.root, data);
    }
    
    _insertRecursive(node, data) {
        if (node === null) {
            return new TreeNode(data);
        }
        if (data < node.data) {
            node.left = this._insertRecursive(node.left, data);
        } else {
            node.right = this._insertRecursive(node.right, data);
        }
        return node;
    }
    
    // Program 2: Inorder Traversal (Left-Root-Right)
    inorderTraversal(node = this.root, result = []) {
        if (node !== null) {
            this.inorderTraversal(node.left, result);
            result.push(node.data);
            this.inorderTraversal(node.right, result);
        }
        return result;
    }
    
    // Program 3: Preorder Traversal (Root-Left-Right)
    preorderTraversal(node = this.root, result = []) {
        if (node !== null) {
            result.push(node.data);
            this.preorderTraversal(node.left, result);
            this.preorderTraversal(node.right, result);
        }
        return result;
    }
    
    // Program 4: Postorder Traversal (Left-Right-Root)
    postorderTraversal(node = this.root, result = []) {
        if (node !== null) {
            this.postorderTraversal(node.left, result);
            this.postorderTraversal(node.right, result);
            result.push(node.data);
        }
        return result;
    }
    
    // Program 5: Level Order Traversal (BFS)
    levelOrderTraversal() {
        if (!this.root) return [];
        const result = [];
        const queue = [this.root];
        
        while (queue.length > 0) {
            const node = queue.shift();
            result.push(node.data);
            if (node.left) queue.push(node.left);
            if (node.right) queue.push(node.right);
        }
        return result;
    }
    
    // Program 6: Find Height of Tree
    height(node = this.root) {
        if (node === null) return 0;
        return 1 + Math.max(this.height(node.left), this.height(node.right));
    }
    
    // Program 7: Count Nodes in Tree
    countNodes(node = this.root) {
        if (node === null) return 0;
        return 1 + this.countNodes(node.left) + this.countNodes(node.right);
    }
    
    // Program 8: Search Element in Tree
    search(data, node = this.root) {
        if (node === null) return false;
        if (node.data === data) return true;
        return this.search(data, node.left) || this.search(data, node.right);
    }
    
    // Program 9: Find Maximum Element
    findMax(node = this.root) {
        if (node === null) return -Infinity;
        return Math.max(node.data, 
                       this.findMax(node.left), 
                       this.findMax(node.right));
    }
    
    // Program 10: Find Minimum Element
    findMin(node = this.root) {
        if (node === null) return Infinity;
        return Math.min(node.data, 
                       this.findMin(node.left), 
                       this.findMin(node.right));
    }
}

// Program 11: Check if Two Trees are Identical
function areIdentical(root1, root2) {
    if (root1 === null && root2 === null) return true;
    if (root1 === null || root2 === null) return false;
    return root1.data === root2.data &&
           areIdentical(root1.left, root2.left) &&
           areIdentical(root1.right, root2.right);
}

// Program 12: Mirror a Binary Tree
function mirrorTree(node) {
    if (node === null) return null;
    
    const left = mirrorTree(node.left);
    const right = mirrorTree(node.right);
    
    node.left = right;
    node.right = left;
    
    return node;
}

// Program 13: Check if Tree is Balanced
function isBalanced(node) {
    if (node === null) return true;
    
    function getHeight(n) {
        if (n === null) return 0;
        return 1 + Math.max(getHeight(n.left), getHeight(n.right));
    }
    
    const leftHeight = getHeight(node.left);
    const rightHeight = getHeight(node.right);
    
    return Math.abs(leftHeight - rightHeight) <= 1 &&
           isBalanced(node.left) &&
           isBalanced(node.right);
}

// Program 14: Diameter of Binary Tree
function diameter(node) {
    let maxDiameter = 0;
    
    function height(n) {
        if (n === null) return 0;
        const leftHeight = height(n.left);
        const rightHeight = height(n.right);
        maxDiameter = Math.max(maxDiameter, leftHeight + rightHeight);
        return 1 + Math.max(leftHeight, rightHeight);
    }
    
    height(node);
    return maxDiameter;
}

// Program 15: Check if Tree is Complete Binary Tree
function isCompleteBinaryTree(root) {
    if (!root) return true;
    
    const queue = [root];
    let foundNull = false;
    
    while (queue.length > 0) {
        const node = queue.shift();
        
        if (node === null) {
            foundNull = true;
        } else {
            if (foundNull) return false;
            queue.push(node.left);
            queue.push(node.right);
        }
    }
    return true;
}

// Test cases
console.log("Day 9 - Tree Basics:");
const tree = new BinaryTree();
tree.insert(50);
tree.insert(30);
tree.insert(20);
tree.insert(40);
tree.insert(70);
tree.insert(60);
tree.insert(80);

console.log("Inorder:", tree.inorderTraversal());
console.log("Preorder:", tree.preorderTraversal());
console.log("Postorder:", tree.postorderTraversal());
console.log("Level Order:", tree.levelOrderTraversal());
console.log("Height:", tree.height());
console.log("Count Nodes:", tree.countNodes());
console.log("Search 40:", tree.search(40));
console.log("Max:", tree.findMax());
console.log("Min:", tree.findMin());
console.log("Is Balanced:", isBalanced(tree.root));
console.log("Diameter:", diameter(tree.root));
