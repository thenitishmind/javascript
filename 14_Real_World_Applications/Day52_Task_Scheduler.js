// ==========================================
// DAY 52: TASK SCHEDULER - REAL WORLD PROJECT
// ==========================================

// Project: CPU Task Scheduler
function leastInterval(tasks, n) {
    const frequency = new Map();
    for (let task of tasks) {
        frequency.set(task, (frequency.get(task) || 0) + 1);
    }
    
    const maxFreq = Math.max(...frequency.values());
    const maxFreqCount = Array.from(frequency.values()).filter(f => f === maxFreq).length;
    
    const minTime = (maxFreq - 1) * (n + 1) + maxFreqCount;
    
    return Math.max(minTime, tasks.length);
}

// Project: Process Scheduling Simulation
class TaskScheduler {
    constructor() {
        this.tasks = [];
        this.queue = [];
    }
    
    addTask(id, priority, duration) {
        this.tasks.push({ id, priority, duration, arrival: Date.now() });
        this.queue.push({ id, priority, duration, arrival: Date.now() });
        this.queue.sort((a, b) => b.priority - a.priority);
    }
    
    schedule() {
        if (this.queue.length === 0) return null;
        return this.queue.shift();
    }
    
    getRemainingTasks() {
        return this.queue.length;
    }
}

console.log("Day 52 - Task Scheduler");
