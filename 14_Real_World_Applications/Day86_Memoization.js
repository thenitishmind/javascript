// ==========================================
// DAY 86: MEMOIZATION
// ==========================================

// Project 1: Memoization Decorator
function memoize(fn) {
    const cache = new Map();
    
    return function(...args) {
        const key = JSON.stringify(args);
        if (cache.has(key)) {
            return cache.get(key);
        }
        
        const result = fn.apply(this, args);
        cache.set(key, result);
        return result;
    };
}

// Project 2: LRU Memoization
class LRUMemo {
    constructor(maxSize) {
        this.maxSize = maxSize;
        this.cache = new Map();
    }
    
    memoize(fn) {
        return (...args) => {
            const key = JSON.stringify(args);
            
            if (this.cache.has(key)) {
                const value = this.cache.get(key);
                this.cache.delete(key);
                this.cache.set(key, value);
                return value;
            }
            
            const result = fn(...args);
            
            if (this.cache.size >= this.maxSize) {
                const firstKey = this.cache.keys().next().value;
                this.cache.delete(firstKey);
            }
            
            this.cache.set(key, result);
            return result;
        };
    }
}

console.log("Day 86 - Memoization");
