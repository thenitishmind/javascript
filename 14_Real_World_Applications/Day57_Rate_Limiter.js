// ==========================================
// DAY 57: RATE LIMITER - REAL WORLD PROJECT
// ==========================================

// Project: Token Bucket Rate Limiter
class RateLimiter {
    constructor(maxRequests, windowMs) {
        this.maxRequests = maxRequests;
        this.windowMs = windowMs;
        this.requests = [];
    }
    
    isAllowed(timestamp) {
        // Remove old requests outside window
        this.requests = this.requests.filter(
            time => timestamp - time < this.windowMs
        );
        
        if (this.requests.length < this.maxRequests) {
            this.requests.push(timestamp);
            return true;
        }
        
        return false;
    }
}

// Project: Sliding Window Rate Limiter
class SlidingWindowRateLimiter {
    constructor(limit, windowMs) {
        this.limit = limit;
        this.windowMs = windowMs;
        this.window = [];
    }
    
    isAllowed(timestamp) {
        // Remove timestamps outside current window
        this.window = this.window.filter(
            t => timestamp - t < this.windowMs
        );
        
        if (this.window.length < this.limit) {
            this.window.push(timestamp);
            return true;
        }
        
        return false;
    }
}

console.log("Day 57 - Rate Limiter");
