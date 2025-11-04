// ==========================================
// DAY 70: SEARCH ENGINE
// ==========================================

// Project: Simple Search Engine
class SearchEngine {
    constructor() {
        this.index = new Map();
        this.documents = [];
    }
    
    addDocument(id, content) {
        this.documents[id] = content;
        const words = content.toLowerCase().split(/\s+/);
        
        for (let word of words) {
            if (!this.index.has(word)) {
                this.index.set(word, new Set());
            }
            this.index.get(word).add(id);
        }
    }
    
    search(query) {
        const words = query.toLowerCase().split(/\s+/);
        const results = new Map();
        
        for (let word of words) {
            if (this.index.has(word)) {
                for (let docId of this.index.get(word)) {
                    results.set(docId, (results.get(docId) || 0) + 1);
                }
            }
        }
        
        return Array.from(results.entries())
                   .sort((a, b) => b[1] - a[1])
                   .map(([id]) => id);
    }
}

console.log("Day 70 - Search Engine");
