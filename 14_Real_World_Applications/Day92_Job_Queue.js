// ==========================================
// DAY 92: JOB QUEUE SYSTEM
// ==========================================

// Project: Priority Job Queue
class JobQueue {
    constructor() {
        this.jobs = [];
    }
    
    enqueue(job, priority) {
        this.jobs.push({ job, priority, id: Date.now() });
        this.jobs.sort((a, b) => b.priority - a.priority);
    }
    
    dequeue() {
        return this.jobs.shift();
    }
    
    isEmpty() {
        return this.jobs.length === 0;
    }
    
    size() {
        return this.jobs.length;
    }
}

// Project: Delayed Job Queue
class DelayedJobQueue {
    constructor() {
        this.jobs = [];
    }
    
    schedule(job, delay) {
        const executeAt = Date.now() + delay;
        this.jobs.push({ job, executeAt });
        this.jobs.sort((a, b) => a.executeAt - b.executeAt);
    }
    
    getReadyJobs() {
        const now = Date.now();
        const ready = [];
        
        while (this.jobs.length > 0 && this.jobs[0].executeAt <= now) {
            ready.push(this.jobs.shift().job);
        }
        
        return ready;
    }
}

console.log("Day 92 - Job Queue System");
