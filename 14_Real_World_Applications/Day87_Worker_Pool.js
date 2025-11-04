// ==========================================
// DAY 87: WORKER POOL
// ==========================================

// Project: Task Worker Pool
class WorkerPool {
    constructor(size) {
        this.size = size;
        this.workers = [];
        this.queue = [];
        this.active = 0;
    }
    
    async execute(task) {
        return new Promise((resolve, reject) => {
            if (this.active < this.size) {
                this.processTask(task, resolve, reject);
            } else {
                this.queue.push({ task, resolve, reject });
            }
        });
    }
    
    async processTask(task, resolve, reject) {
        this.active++;
        try {
            const result = await task();
            resolve(result);
        } catch (error) {
            reject(error);
        } finally {
            this.active--;
            if (this.queue.length > 0) {
                const { task, resolve, reject } = this.queue.shift();
                this.processTask(task, resolve, reject);
            }
        }
    }
}

console.log("Day 87 - Worker Pool");
