// ==========================================
// DAY 53: CACHE IMPLEMENTATION - REAL WORLD
// ==========================================

// Project 1: LFU Cache
class LFUCache {
    constructor(capacity) {
        this.capacity = capacity;
        this.cache = new Map();
        this.freqMap = new Map();
        this.minFreq = 0;
    }
    
    get(key) {
        if (!this.cache.has(key)) return -1;
        
        const node = this.cache.get(key);
        this.updateFreq(node);
        return node.value;
    }
    
    put(key, value) {
        if (this.capacity === 0) return;
        
        if (this.cache.has(key)) {
            const node = this.cache.get(key);
            node.value = value;
            this.updateFreq(node);
        } else {
            if (this.cache.size >= this.capacity) {
                this.evict();
            }
            
            const node = { key, value, freq: 1 };
            this.cache.set(key, node);
            
            if (!this.freqMap.has(1)) {
                this.freqMap.set(1, []);
            }
            this.freqMap.get(1).push(node);
            
            this.minFreq = 1;
        }
    }
    
    updateFreq(node) {
        const freq = node.freq;
        const list = this.freqMap.get(freq);
        const index = list.indexOf(node);
        list.splice(index, 1);
        
        if (list.length === 0 && freq === this.minFreq) {
            this.minFreq++;
        }
        
        node.freq++;
        if (!this.freqMap.has(node.freq)) {
            this.freqMap.set(node.freq, []);
        }
        this.freqMap.get(node.freq).push(node);
    }
    
    evict() {
        const list = this.freqMap.get(this.minFreq);
        const node = list.shift();
        this.cache.delete(node.key);
    }
}

// Project 2: FIFO Cache
class FIFOCache {
    constructor(capacity) {
        this.capacity = capacity;
        this.cache = new Map();
    }
    
    get(key) {
        if (!this.cache.has(key)) return -1;
        return this.cache.get(key);
    }
    
    put(key, value) {
        if (this.cache.has(key)) {
            this.cache.set(key, value);
        } else {
            if (this.cache.size >= this.capacity) {
                const firstKey = this.cache.keys().next().value;
                this.cache.delete(firstKey);
            }
            this.cache.set(key, value);
        }
    }
}

console.log("Day 53 - Cache Implementation");
