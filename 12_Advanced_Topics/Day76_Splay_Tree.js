// ==========================================
// DAY 76: SPLAY TREE
// ==========================================

// Project: Splay Tree Implementation
class SplayNode {
    constructor(key) {
        this.key = key;
        this.left = null;
        this.right = null;
    }
}

class SplayTree {
    constructor() {
        this.root = null;
    }
    
    rightRotate(x) {
        const y = x.left;
        x.left = y.right;
        y.right = x;
        return y;
    }
    
    leftRotate(x) {
        const y = x.right;
        x.right = y.left;
        y.left = x;
        return y;
    }
    
    splay(root, key) {
        if (!root || root.key === key) return root;
        
        if (root.key > key) {
            if (!root.left) return root;
            
            if (root.left.key > key) {
                root.left.left = this.splay(root.left.left, key);
                root = this.rightRotate(root);
            } else if (root.left.key < key) {
                root.left.right = this.splay(root.left.right, key);
                if (root.left.right) {
                    root.left = this.leftRotate(root.left);
                }
            }
            
            return root.left ? this.rightRotate(root) : root;
        } else {
            if (!root.right) return root;
            
            if (root.right.key > key) {
                root.right.left = this.splay(root.right.left, key);
                if (root.right.left) {
                    root.right = this.rightRotate(root.right);
                }
            } else if (root.right.key < key) {
                root.right.right = this.splay(root.right.right, key);
                root = this.leftRotate(root);
            }
            
            return root.right ? this.leftRotate(root) : root;
        }
    }
    
    insert(key) {
        if (!this.root) {
            this.root = new SplayNode(key);
            return;
        }
        
        this.root = this.splay(this.root, key);
        
        if (this.root.key === key) return;
        
        const newNode = new SplayNode(key);
        
        if (this.root.key > key) {
            newNode.right = this.root;
            newNode.left = this.root.left;
            this.root.left = null;
        } else {
            newNode.left = this.root;
            newNode.right = this.root.right;
            this.root.right = null;
        }
        
        this.root = newNode;
    }
    
    search(key) {
        this.root = this.splay(this.root, key);
        return this.root && this.root.key === key;
    }
}

console.log("Day 76 - Splay Tree");
