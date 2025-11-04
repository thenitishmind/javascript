// ==========================================
// DAY 74: BLOOM FILTER
// ==========================================

// Project: Bloom Filter Implementation
class BloomFilter {
    constructor(size, hashFunctions) {
        this.size = size;
        this.bits = Array(size).fill(0);
        this.hashFunctions = hashFunctions;
    }
    
    hash1(str) {
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            hash = ((hash << 5) - hash) + str.charCodeAt(i);
            hash = hash & hash;
        }
        return Math.abs(hash) % this.size;
    }
    
    hash2(str) {
        let hash = 5381;
        for (let i = 0; i < str.length; i++) {
            hash = ((hash << 5) + hash) + str.charCodeAt(i);
        }
        return Math.abs(hash) % this.size;
    }
    
    add(item) {
        const hash1 = this.hash1(item);
        const hash2 = this.hash2(item);
        this.bits[hash1] = 1;
        this.bits[hash2] = 1;
    }
    
    contains(item) {
        const hash1 = this.hash1(item);
        const hash2 = this.hash2(item);
        return this.bits[hash1] === 1 && this.bits[hash2] === 1;
    }
}

console.log("Day 74 - Bloom Filter");
