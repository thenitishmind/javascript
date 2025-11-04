// ==========================================
// DAY 10: BINARY SEARCH TREE (BST) PROGRAMS
// ==========================================

// BST Node
class BSTNode {
    constructor(data) {
        this.data = data;
        this.left = null;
        this.right = null;
    }
}

// Program 1: BST Implementation
class BinarySearchTree {
    constructor() {
        this.root = null;
    }
    
    // Insert in BST
    insert(data) {
        this.root = this._insertRecursive(this.root, data);
    }
    
    _insertRecursive(node, data) {
        if (node === null) {
            return new BSTNode(data);
        }
        if (data < node.data) {
            node.left = this._insertRecursive(node.left, data);
        } else if (data > node.data) {
            node.right = this._insertRecursive(node.right, data);
        }
        return node;
    }
    
    // Program 2: Search in BST
    search(data) {
        return this._searchRecursive(this.root, data);
    }
    
    _searchRecursive(node, data) {
        if (node === null) return false;
        if (node.data === data) return true;
        if (data < node.data) {
            return this._searchRecursive(node.left, data);
        }
        return this._searchRecursive(node.right, data);
    }
    
    // Program 3: Delete from BST
    delete(data) {
        this.root = this._deleteRecursive(this.root, data);
    }
    
    _deleteRecursive(node, data) {
        if (node === null) return null;
        
        if (data < node.data) {
            node.left = this._deleteRecursive(node.left, data);
        } else if (data > node.data) {
            node.right = this._deleteRecursive(node.right, data);
        } else {
            // Node to delete found
            if (node.left === null) return node.right;
            if (node.right === null) return node.left;
            
            // Node with two children
            node.data = this._minValue(node.right);
            node.right = this._deleteRecursive(node.right, node.data);
        }
        return node;
    }
    
    _minValue(node) {
        while (node.left !== null) {
            node = node.left;
        }
        return node.data;
    }
    
    // Program 4: Find Minimum in BST
    findMin(node = this.root) {
        while (node && node.left !== null) {
            node = node.left;
        }
        return node ? node.data : null;
    }
    
    // Program 5: Find Maximum in BST
    findMax(node = this.root) {
        while (node && node.right !== null) {
            node = node.right;
        }
        return node ? node.data : null;
    }
    
    // Program 6: Validate BST
    isValidBST(node = this.root, min = -Infinity, max = Infinity) {
        if (node === null) return true;
        if (node.data <= min || node.data >= max) return false;
        return this.isValidBST(node.left, min, node.data) &&
               this.isValidBST(node.right, node.data, max);
    }
    
    // Program 7: Find Inorder Successor
    inorderSuccessor(data) {
        let successor = null;
        let current = this.root;
        
        while (current !== null) {
            if (current.data > data) {
                successor = current;
                current = current.left;
            } else {
                current = current.right;
            }
        }
        return successor ? successor.data : null;
    }
    
    // Program 8: Find Inorder Predecessor
    inorderPredecessor(data) {
        let predecessor = null;
        let current = this.root;
        
        while (current !== null) {
            if (current.data < data) {
                predecessor = current;
                current = current.right;
            } else {
                current = current.left;
            }
        }
        return predecessor ? predecessor.data : null;
    }
    
    // Program 9: Find Kth Smallest Element
    kthSmallest(k) {
        const result = [];
        this._inorderTraversal(this.root, result);
        return result[k - 1] || null;
    }
    
    _inorderTraversal(node, result) {
        if (node !== null) {
            this._inorderTraversal(node.left, result);
            result.push(node.data);
            this._inorderTraversal(node.right, result);
        }
    }
    
    // Program 10: Range Sum Query
    rangeSum(low, high, node = this.root) {
        if (node === null) return 0;
        
        if (node.data < low) {
            return this.rangeSum(low, high, node.right);
        }
        if (node.data > high) {
            return this.rangeSum(low, high, node.left);
        }
        
        return node.data +
               this.rangeSum(low, high, node.left) +
               this.rangeSum(low, high, node.right);
    }
    
    // Program 11: Convert Sorted Array to BST
    static sortedArrayToBST(arr) {
        function buildBST(left, right) {
            if (left > right) return null;
            const mid = Math.floor((left + right) / 2);
            const node = new BSTNode(arr[mid]);
            node.left = buildBST(left, mid - 1);
            node.right = buildBST(mid + 1, right);
            return node;
        }
        return buildBST(0, arr.length - 1);
    }
    
    // Program 12: Lowest Common Ancestor (LCA)
    lca(node1, node2, root = this.root) {
        if (root === null) return null;
        if (root.data > node1 && root.data > node2) {
            return this.lca(node1, node2, root.left);
        }
        if (root.data < node1 && root.data < node2) {
            return this.lca(node1, node2, root.right);
        }
        return root.data;
    }
    
    // Inorder traversal for display
    inorder() {
        const result = [];
        this._inorderTraversal(this.root, result);
        return result;
    }
}

// Program 13: Check if Array Represents Inorder of BST
function isValidInorder(arr) {
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] <= arr[i - 1]) {
            return false;
        }
    }
    return true;
}

// Program 14: Merge Two BSTs
function mergeBST(root1, root2) {
    function inorderToList(node, list) {
        if (node === null) return;
        inorderToList(node.left, list);
        list.push(node.data);
        inorderToList(node.right, list);
    }
    
    const list1 = [];
    const list2 = [];
    inorderToList(root1, list1);
    inorderToList(root2, list2);
    
    // Merge two sorted lists
    const merged = [];
    let i = 0, j = 0;
    while (i < list1.length && j < list2.length) {
        if (list1[i] < list2[j]) {
            merged.push(list1[i++]);
        } else {
            merged.push(list2[j++]);
        }
    }
    while (i < list1.length) merged.push(list1[i++]);
    while (j < list2.length) merged.push(list2[j++]);
    
    return BinarySearchTree.sortedArrayToBST(merged);
}

// Test cases
console.log("Day 10 - BST Programs:");
const bst = new BinarySearchTree();
bst.insert(50);
bst.insert(30);
bst.insert(20);
bst.insert(40);
bst.insert(70);
bst.insert(60);
bst.insert(80);

console.log("Inorder:", bst.inorder());
console.log("Search 40:", bst.search(40));
console.log("Min:", bst.findMin());
console.log("Max:", bst.findMax());
console.log("Is Valid BST:", bst.isValidBST());
console.log("Inorder Successor of 40:", bst.inorderSuccessor(40));
console.log("Kth Smallest (3rd):", bst.kthSmallest(3));
console.log("Range Sum [20, 60]:", bst.rangeSum(20, 60));
console.log("LCA of 20 and 40:", bst.lca(20, 40));
bst.delete(30);
console.log("After deleting 30:", bst.inorder());
