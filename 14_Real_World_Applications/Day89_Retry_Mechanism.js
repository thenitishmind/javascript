// ==========================================
// DAY 89: RETRY MECHANISM
// ==========================================

// Project: Exponential Backoff Retry
class RetryMechanism {
    constructor(maxRetries, baseDelay) {
        this.maxRetries = maxRetries;
        this.baseDelay = baseDelay;
    }
    
    async retry(fn) {
        for (let attempt = 0; attempt <= this.maxRetries; attempt++) {
            try {
                return await fn();
            } catch (error) {
                if (attempt === this.maxRetries) {
                    throw error;
                }
                
                const delay = this.baseDelay * Math.pow(2, attempt);
                await this.sleep(delay);
            }
        }
    }
    
    sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

console.log("Day 89 - Retry Mechanism");
