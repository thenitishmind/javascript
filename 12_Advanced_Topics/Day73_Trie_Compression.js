// ==========================================
// DAY 73: TRIE COMPRESSION (RADIX TREE)
// ==========================================

// Project: Compressed Trie (Radix Tree)
class RadixNode {
    constructor() {
        this.children = new Map();
        this.value = null;
        this.isEnd = false;
    }
}

class RadixTree {
    constructor() {
        this.root = new RadixNode();
    }
    
    insert(key, value) {
        this._insert(this.root, key, value);
    }
    
    _insert(node, key, value) {
        if (key.length === 0) {
            node.value = value;
            node.isEnd = true;
            return;
        }
        
        let found = false;
        for (let [childKey, childNode] of node.children) {
            const commonPrefix = this.commonPrefix(childKey, key);
            
            if (commonPrefix.length > 0) {
                found = true;
                
                if (commonPrefix === childKey) {
                    this._insert(childNode, key.substring(commonPrefix.length), value);
                } else {
                    const newNode = new RadixNode();
                    const remainingChildKey = childKey.substring(commonPrefix.length);
                    const remainingKey = key.substring(commonPrefix.length);
                    
                    newNode.children.set(remainingChildKey, childNode);
                    node.children.delete(childKey);
                    node.children.set(commonPrefix, newNode);
                    
                    if (remainingKey.length === 0) {
                        newNode.value = value;
                        newNode.isEnd = true;
                    } else {
                        this._insert(newNode, remainingKey, value);
                    }
                }
                break;
            }
        }
        
        if (!found) {
            const newNode = new RadixNode();
            newNode.value = value;
            newNode.isEnd = true;
            node.children.set(key, newNode);
        }
    }
    
    commonPrefix(str1, str2) {
        let i = 0;
        while (i < str1.length && i < str2.length && str1[i] === str2[i]) {
            i++;
        }
        return str1.substring(0, i);
    }
    
    search(key) {
        return this._search(this.root, key);
    }
    
    _search(node, key) {
        if (key.length === 0) {
            return node.isEnd ? node.value : null;
        }
        
        for (let [childKey, childNode] of node.children) {
            if (key.startsWith(childKey)) {
                return this._search(childNode, key.substring(childKey.length));
            }
        }
        
        return null;
    }
}

console.log("Day 73 - Trie Compression (Radix Tree)");
