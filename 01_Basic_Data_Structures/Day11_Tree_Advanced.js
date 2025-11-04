// ==========================================
// DAY 11: ADVANCED TREE DSA PROGRAMS
// ==========================================

class TreeNode {
    constructor(data) {
        this.data = data;
        this.left = null;
        this.right = null;
    }
}

// Program 1: Construct Tree from Preorder and Inorder
function buildTreeFromPreIn(preorder, inorder) {
    if (preorder.length === 0 || inorder.length === 0) return null;
    
    const root = new TreeNode(preorder[0]);
    const rootIndex = inorder.indexOf(preorder[0]);
    
    root.left = buildTreeFromPreIn(
        preorder.slice(1, rootIndex + 1),
        inorder.slice(0, rootIndex)
    );
    root.right = buildTreeFromPreIn(
        preorder.slice(rootIndex + 1),
        inorder.slice(rootIndex + 1)
    );
    
    return root;
}

// Program 2: Construct Tree from Postorder and Inorder
function buildTreeFromPostIn(postorder, inorder) {
    if (postorder.length === 0 || inorder.length === 0) return null;
    
    const rootVal = postorder[postorder.length - 1];
    const root = new TreeNode(rootVal);
    const rootIndex = inorder.indexOf(rootVal);
    
    root.left = buildTreeFromPostIn(
        postorder.slice(0, rootIndex),
        inorder.slice(0, rootIndex)
    );
    root.right = buildTreeFromPostIn(
        postorder.slice(rootIndex, postorder.length - 1),
        inorder.slice(rootIndex + 1)
    );
    
    return root;
}

// Program 3: Serialize and Deserialize Binary Tree
function serialize(root) {
    const result = [];
    
    function preorder(node) {
        if (node === null) {
            result.push('null');
            return;
        }
        result.push(node.data.toString());
        preorder(node.left);
        preorder(node.right);
    }
    
    preorder(root);
    return result.join(',');
}

function deserialize(data) {
    const nodes = data.split(',');
    let index = 0;
    
    function build() {
        if (index >= nodes.length || nodes[index] === 'null') {
            index++;
            return null;
        }
        const node = new TreeNode(parseInt(nodes[index++]));
        node.left = build();
        node.right = build();
        return node;
    }
    
    return build();
}

// Program 4: Check if Tree is Symmetric
function isSymmetric(root) {
    function isMirror(left, right) {
        if (left === null && right === null) return true;
        if (left === null || right === null) return false;
        return left.data === right.data &&
               isMirror(left.left, right.right) &&
               isMirror(left.right, right.left);
    }
    
    return root === null || isMirror(root.left, root.right);
}

// Program 5: Zigzag Level Order Traversal
function zigzagLevelOrder(root) {
    if (!root) return [];
    
    const result = [];
    const queue = [root];
    let leftToRight = true;
    
    while (queue.length > 0) {
        const levelSize = queue.length;
        const level = [];
        
        for (let i = 0; i < levelSize; i++) {
            const node = queue.shift();
            if (leftToRight) {
                level.push(node.data);
            } else {
                level.unshift(node.data);
            }
            if (node.left) queue.push(node.left);
            if (node.right) queue.push(node.right);
        }
        
        result.push(level);
        leftToRight = !leftToRight;
    }
    
    return result;
}

// Program 6: Boundary Traversal of Binary Tree
function boundaryTraversal(root) {
    if (!root) return [];
    
    const result = [];
    
    // Left boundary (excluding leaf)
    function leftBoundary(node) {
        if (!node || (!node.left && !node.right)) return;
        result.push(node.data);
        if (node.left) {
            leftBoundary(node.left);
        } else {
            leftBoundary(node.right);
        }
    }
    
    // Leaves
    function leaves(node) {
        if (!node) return;
        if (!node.left && !node.right) {
            result.push(node.data);
            return;
        }
        leaves(node.left);
        leaves(node.right);
    }
    
    // Right boundary (excluding leaf, reverse order)
    function rightBoundary(node) {
        if (!node || (!node.left && !node.right)) return;
        if (node.right) {
            rightBoundary(node.right);
        } else {
            rightBoundary(node.left);
        }
        result.push(node.data);
    }
    
    result.push(root.data);
    leftBoundary(root.left);
    leaves(root);
    rightBoundary(root.right);
    
    return result;
}

// Program 7: Vertical Order Traversal
function verticalOrder(root) {
    if (!root) return [];
    
    const map = new Map();
    const queue = [[root, 0]];
    
    while (queue.length > 0) {
        const [node, hd] = queue.shift();
        
        if (!map.has(hd)) {
            map.set(hd, []);
        }
        map.get(hd).push(node.data);
        
        if (node.left) queue.push([node.left, hd - 1]);
        if (node.right) queue.push([node.right, hd + 1]);
    }
    
    const sortedKeys = Array.from(map.keys()).sort((a, b) => a - b);
    return sortedKeys.map(key => map.get(key));
}

// Program 8: Top View of Binary Tree
function topView(root) {
    if (!root) return [];
    
    const map = new Map();
    const queue = [[root, 0]];
    
    while (queue.length > 0) {
        const [node, hd] = queue.shift();
        
        if (!map.has(hd)) {
            map.set(hd, node.data);
        }
        
        if (node.left) queue.push([node.left, hd - 1]);
        if (node.right) queue.push([node.right, hd + 1]);
    }
    
    const sortedKeys = Array.from(map.keys()).sort((a, b) => a - b);
    return sortedKeys.map(key => map.get(key));
}

// Program 9: Bottom View of Binary Tree
function bottomView(root) {
    if (!root) return [];
    
    const map = new Map();
    const queue = [[root, 0]];
    
    while (queue.length > 0) {
        const [node, hd] = queue.shift();
        
        map.set(hd, node.data);
        
        if (node.left) queue.push([node.left, hd - 1]);
        if (node.right) queue.push([node.right, hd + 1]);
    }
    
    const sortedKeys = Array.from(map.keys()).sort((a, b) => a - b);
    return sortedKeys.map(key => map.get(key));
}

// Program 10: Left View of Binary Tree
function leftView(root) {
    if (!root) return [];
    
    const result = [];
    const queue = [root];
    
    while (queue.length > 0) {
        const levelSize = queue.length;
        result.push(queue[0].data);
        
        for (let i = 0; i < levelSize; i++) {
            const node = queue.shift();
            if (node.left) queue.push(node.left);
            if (node.right) queue.push(node.right);
        }
    }
    
    return result;
}

// Program 11: Right View of Binary Tree
function rightView(root) {
    if (!root) return [];
    
    const result = [];
    const queue = [root];
    
    while (queue.length > 0) {
        const levelSize = queue.length;
        result.push(queue[levelSize - 1].data);
        
        for (let i = 0; i < levelSize; i++) {
            const node = queue.shift();
            if (node.left) queue.push(node.left);
            if (node.right) queue.push(node.right);
        }
    }
    
    return result;
}

// Program 12: Maximum Path Sum
function maxPathSum(root) {
    let maxSum = -Infinity;
    
    function dfs(node) {
        if (!node) return 0;
        
        const left = Math.max(0, dfs(node.left));
        const right = Math.max(0, dfs(node.right));
        
        maxSum = Math.max(maxSum, node.data + left + right);
        
        return node.data + Math.max(left, right);
    }
    
    dfs(root);
    return maxSum;
}

// Test cases
console.log("Day 11 - Advanced Tree Programs:");
const preorder = [3, 9, 20, 15, 7];
const inorder = [9, 3, 15, 20, 7];
const tree = buildTreeFromPreIn(preorder, inorder);
console.log("Tree built from Preorder and Inorder");
console.log("Serialized:", serialize(tree));
console.log("Is Symmetric:", isSymmetric(tree));
