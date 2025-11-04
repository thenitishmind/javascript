// ==========================================
// DAY 36: TRIE APPLICATIONS
// ==========================================

class TrieNode {
    constructor() {
        this.children = new Map();
        this.isEnd = false;
        this.count = 0;
    }
}

// Project 1: Implement Trie (Prefix Tree) with Word Count
class Trie {
    constructor() {
        this.root = new TrieNode();
    }
    
    insert(word) {
        let current = this.root;
        for (let char of word) {
            if (!current.children.has(char)) {
                current.children.set(char, new TrieNode());
            }
            current = current.children.get(char);
            current.count++;
        }
        current.isEnd = true;
    }
    
    search(word) {
        let current = this.root;
        for (let char of word) {
            if (!current.children.has(char)) {
                return false;
            }
            current = current.children.get(char);
        }
        return current.isEnd;
    }
    
    startsWith(prefix) {
        let current = this.root;
        for (let char of prefix) {
            if (!current.children.has(char)) {
                return false;
            }
            current = current.children.get(char);
        }
        return true;
    }
    
    countWordsWithPrefix(prefix) {
        let current = this.root;
        for (let char of prefix) {
            if (!current.children.has(char)) {
                return 0;
            }
            current = current.children.get(char);
        }
        return current.count;
    }
}

// Project 2: Word Search II using Trie
function findWords(board, words) {
    const trie = new Trie();
    for (let word of words) {
        trie.insert(word);
    }
    
    const result = [];
    const directions = [[-1, 0], [1, 0], [0, -1], [0, 1]];
    
    function backtrack(row, col, node, path) {
        if (node.isEnd) {
            result.push(path);
            node.isEnd = false; // Avoid duplicates
        }
        
        if (row < 0 || row >= board.length || col < 0 || col >= board[0].length) {
            return;
        }
        
        const char = board[row][col];
        const childNode = node.children.get(char);
        
        if (!childNode) return;
        
        board[row][col] = '#';
        
        for (let [dx, dy] of directions) {
            backtrack(row + dx, col + dy, childNode, path + char);
        }
        
        board[row][col] = char;
    }
    
    for (let i = 0; i < board.length; i++) {
        for (let j = 0; j < board[0].length; j++) {
            backtrack(i, j, trie.root, '');
        }
    }
    
    return result;
}

console.log("Day 36 - Trie Applications");
