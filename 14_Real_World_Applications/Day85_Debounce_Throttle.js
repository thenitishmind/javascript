// ==========================================
// DAY 85: DEBOUNCE & THROTTLE
// ==========================================

// Project 1: Debounce Implementation
function debounce(func, delay) {
    let timeoutId;
    
    return function(...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func.apply(this, args), delay);
    };
}

// Project 2: Throttle Implementation
function throttle(func, delay) {
    let lastCall = 0;
    
    return function(...args) {
        const now = Date.now();
        if (now - lastCall >= delay) {
            lastCall = now;
            return func.apply(this, args);
        }
    };
}

// Project 3: Request Debouncer
class RequestDebouncer {
    constructor(delay) {
        this.delay = delay;
        this.timeouts = new Map();
    }
    
    debounce(key, requestFn) {
        if (this.timeouts.has(key)) {
            clearTimeout(this.timeouts.get(key));
        }
        
        const timeoutId = setTimeout(() => {
            requestFn();
            this.timeouts.delete(key);
        }, this.delay);
        
        this.timeouts.set(key, timeoutId);
    }
}

console.log("Day 85 - Debounce & Throttle");
