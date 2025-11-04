// ==========================================
// DAY 18: TRIE DSA PROGRAMS
// ==========================================

// Trie Node
class TrieNode {
    constructor() {
        this.children = new Map();
        this.isEndOfWord = false;
    }
}

// Program 1: Trie Implementation
class Trie {
    constructor() {
        this.root = new TrieNode();
    }
    
    // Insert word
    insert(word) {
        let current = this.root;
        
        for (let char of word) {
            if (!current.children.has(char)) {
                current.children.set(char, new TrieNode());
            }
            current = current.children.get(char);
        }
        
        current.isEndOfWord = true;
    }
    
    // Search word
    search(word) {
        let current = this.root;
        
        for (let char of word) {
            if (!current.children.has(char)) {
                return false;
            }
            current = current.children.get(char);
        }
        
        return current.isEndOfWord;
    }
    
    // Check if prefix exists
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
    
    // Delete word
    delete(word) {
        return this._deleteHelper(this.root, word, 0);
    }
    
    _deleteHelper(node, word, index) {
        if (index === word.length) {
            if (!node.isEndOfWord) return false;
            node.isEndOfWord = false;
            return node.children.size === 0;
        }
        
        const char = word[index];
        const childNode = node.children.get(char);
        
        if (!childNode) return false;
        
        const shouldDelete = this._deleteHelper(childNode, word, index + 1);
        
        if (shouldDelete) {
            node.children.delete(char);
            return node.children.size === 0 && !node.isEndOfWord;
        }
        
        return false;
    }
    
    // Count words
    countWords() {
        return this._countWordsHelper(this.root);
    }
    
    _countWordsHelper(node) {
        let count = node.isEndOfWord ? 1 : 0;
        
        for (let child of node.children.values()) {
            count += this._countWordsHelper(child);
        }
        
        return count;
    }
    
    // Get all words
    getAllWords() {
        const words = [];
        this._getAllWordsHelper(this.root, '', words);
        return words;
    }
    
    _getAllWordsHelper(node, prefix, words) {
        if (node.isEndOfWord) {
            words.push(prefix);
        }
        
        for (let [char, child] of node.children) {
            this._getAllWordsHelper(child, prefix + char, words);
        }
    }
    
    // Auto-complete suggestions
    autocomplete(prefix) {
        let current = this.root;
        
        // Navigate to prefix
        for (let char of prefix) {
            if (!current.children.has(char)) {
                return [];
            }
            current = current.children.get(char);
        }
        
        // Collect all words with this prefix
        const suggestions = [];
        this._getAllWordsHelper(current, prefix, suggestions);
        return suggestions;
    }
    
    // Longest Common Prefix
    longestCommonPrefix() {
        let current = this.root;
        let prefix = '';
        
        while (current.children.size === 1 && !current.isEndOfWord) {
            const [char, child] = current.children.entries().next().value;
            prefix += char;
            current = child;
        }
        
        return prefix;
    }
}

// Program 2: Word Search in Grid using Trie
function wordSearchInGrid(board, words) {
    const trie = new Trie();
    for (let word of words) {
        trie.insert(word);
    }
    
    const result = [];
    const directions = [[-1, 0], [1, 0], [0, -1], [0, 1]];
    const m = board.length;
    const n = board[0].length;
    
    function backtrack(row, col, node, path) {
        if (node.isEndOfWord) {
            result.push(path);
            node.isEndOfWord = false; // Avoid duplicates
        }
        
        if (row < 0 || row >= m || col < 0 || col >= n) return;
        
        const char = board[row][col];
        const childNode = node.children.get(char);
        
        if (!childNode) return;
        
        board[row][col] = '#'; // Mark as visited
        
        for (let [dx, dy] of directions) {
            backtrack(row + dx, col + dy, childNode, path + char);
        }
        
        board[row][col] = char; // Restore
    }
    
    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            backtrack(i, j, trie.root, '');
        }
    }
    
    return result;
}

// Program 3: Prefix Matching
function prefixMatching(words, prefix) {
    const trie = new Trie();
    for (let word of words) {
        trie.insert(word);
    }
    return trie.autocomplete(prefix);
}

// Program 4: Replace Words (Root Replacement)
function replaceWords(dictionary, sentence) {
    const trie = new Trie();
    for (let word of dictionary) {
        trie.insert(word);
    }
    
    const words = sentence.split(' ');
    
    for (let i = 0; i < words.length; i++) {
        let current = trie.root;
        let prefix = '';
        
        for (let char of words[i]) {
            if (!current.children.has(char)) break;
            current = current.children.get(char);
            prefix += char;
            
            if (current.isEndOfWord) {
                words[i] = prefix;
                break;
            }
        }
    }
    
    return words.join(' ');
}

// Program 5: Word Break using Trie
function wordBreakTrie(s, wordDict) {
    const trie = new Trie();
    for (let word of wordDict) {
        trie.insert(word);
    }
    
    const n = s.length;
    const dp = new Array(n + 1).fill(false);
    dp[0] = true;
    
    for (let i = 0; i < n; i++) {
        if (!dp[i]) continue;
        
        let current = trie.root;
        for (let j = i; j < n; j++) {
            if (!current.children.has(s[j])) break;
            current = current.children.get(s[j]);
            
            if (current.isEndOfWord) {
                dp[j + 1] = true;
            }
        }
    }
    
    return dp[n];
}

// Test cases
console.log("Day 18 - Trie Programs:");
const trie = new Trie();
trie.insert("apple");
trie.insert("app");
trie.insert("apricot");
trie.insert("banana");
trie.insert("band");

console.log("Search 'app':", trie.search("app"));
console.log("StartsWith 'app':", trie.startsWith("app"));
console.log("All Words:", trie.getAllWords());
console.log("Auto-complete 'app':", trie.autocomplete("app"));
console.log("Count Words:", trie.countWords());
console.log("Longest Common Prefix:", trie.longestCommonPrefix());
console.log("Prefix Matching:", prefixMatching(["apple", "app", "apricot"], "app"));
console.log("Replace Words:", replaceWords(["cat", "bat", "rat"], "the cattle was rattled by the battery"));
console.log("Word Break:", wordBreakTrie("leetcode", ["leet", "code"]));
