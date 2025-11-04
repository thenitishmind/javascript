// ==========================================
// DAY 79: AVL TREE
// ==========================================

// Project: AVL Tree Implementation
class AVLNode {
    constructor(key) {
        this.key = key;
        this.left = null;
        this.right = null;
        this.height = 1;
    }
}

class AVLTree {
    constructor() {
        this.root = null;
    }
    
    height(node) {
        return node ? node.height : 0;
    }
    
    getBalance(node) {
        return node ? this.height(node.left) - this.height(node.right) : 0;
    }
    
    rightRotate(y) {
        const x = y.left;
        const T2 = x.right;
        
        x.right = y;
        y.left = T2;
        
        y.height = Math.max(this.height(y.left), this.height(y.right)) + 1;
        x.height = Math.max(this.height(x.left), this.height(x.right)) + 1;
        
        return x;
    }
    
    leftRotate(x) {
        const y = x.right;
        const T2 = y.left;
        
        y.left = x;
        x.right = T2;
        
        x.height = Math.max(this.height(x.left), this.height(x.right)) + 1;
        y.height = Math.max(this.height(y.left), this.height(y.right)) + 1;
        
        return y;
    }
    
    insert(key) {
        this.root = this._insert(this.root, key);
    }
    
    _insert(node, key) {
        if (!node) return new AVLNode(key);
        
        if (key < node.key) {
            node.left = this._insert(node.left, key);
        } else if (key > node.key) {
            node.right = this._insert(node.right, key);
        } else {
            return node;
        }
        
        node.height = 1 + Math.max(this.height(node.left), this.height(node.right));
        
        const balance = this.getBalance(node);
        
        // Left Left
        if (balance > 1 && key < node.left.key) {
            return this.rightRotate(node);
        }
        
        // Right Right
        if (balance < -1 && key > node.right.key) {
            return this.leftRotate(node);
        }
        
        // Left Right
        if (balance > 1 && key > node.left.key) {
            node.left = this.leftRotate(node.left);
            return this.rightRotate(node);
        }
        
        // Right Left
        if (balance < -1 && key < node.right.key) {
            node.right = this.rightRotate(node.right);
            return this.leftRotate(node);
        }
        
        return node;
    }
}

console.log("Day 79 - AVL Tree");
