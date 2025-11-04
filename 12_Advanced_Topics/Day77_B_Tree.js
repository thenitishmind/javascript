// ==========================================
// DAY 77: B-TREE
// ==========================================

// Project: B-Tree Implementation (Simplified)
class BTreeNode {
    constructor(isLeaf) {
        this.keys = [];
        this.children = [];
        this.isLeaf = isLeaf;
    }
}

class BTree {
    constructor(degree) {
        this.degree = degree;
        this.root = new BTreeNode(true);
    }
    
    search(key) {
        return this._search(this.root, key);
    }
    
    _search(node, key) {
        let i = 0;
        while (i < node.keys.length && key > node.keys[i]) {
            i++;
        }
        
        if (i < node.keys.length && node.keys[i] === key) {
            return node;
        }
        
        if (node.isLeaf) {
            return null;
        }
        
        return this._search(node.children[i], key);
    }
    
    insert(key) {
        if (this.root.keys.length === 2 * this.degree - 1) {
            const newRoot = new BTreeNode(false);
            newRoot.children.push(this.root);
            this.splitChild(newRoot, 0);
            this.root = newRoot;
        }
        this._insert(this.root, key);
    }
    
    _insert(node, key) {
        let i = node.keys.length - 1;
        
        if (node.isLeaf) {
            node.keys.push(0);
            while (i >= 0 && node.keys[i] > key) {
                node.keys[i + 1] = node.keys[i];
                i--;
            }
            node.keys[i + 1] = key;
        } else {
            while (i >= 0 && node.keys[i] > key) {
                i--;
            }
            i++;
            
            if (node.children[i].keys.length === 2 * this.degree - 1) {
                this.splitChild(node, i);
                if (node.keys[i] < key) {
                    i++;
                }
            }
            this._insert(node.children[i], key);
        }
    }
    
    splitChild(parent, index) {
        const fullChild = parent.children[index];
        const newChild = new BTreeNode(fullChild.isLeaf);
        
        const mid = this.degree - 1;
        newChild.keys = fullChild.keys.splice(mid + 1);
        
        if (!fullChild.isLeaf) {
            newChild.children = fullChild.children.splice(mid + 1);
        }
        
        parent.keys.splice(index, 0, fullChild.keys[mid]);
        fullChild.keys.pop();
        parent.children.splice(index + 1, 0, newChild);
    }
}

console.log("Day 77 - B-Tree");
