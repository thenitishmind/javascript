// ==========================================
// DAY 68: MESSAGE QUEUE SYSTEM
// ==========================================

// Project: Message Queue Implementation
class MessageQueue {
    constructor() {
        this.queue = [];
        this.subscribers = new Map();
    }
    
    publish(topic, message) {
        this.queue.push({ topic, message, timestamp: Date.now() });
        
        if (this.subscribers.has(topic)) {
            for (let callback of this.subscribers.get(topic)) {
                callback(message);
            }
        }
    }
    
    subscribe(topic, callback) {
        if (!this.subscribers.has(topic)) {
            this.subscribers.set(topic, []);
        }
        this.subscribers.get(topic).push(callback);
    }
    
    dequeue() {
        return this.queue.shift();
    }
    
    size() {
        return this.queue.length;
    }
}

console.log("Day 68 - Message Queue System");
