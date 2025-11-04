// ==========================================
// DAY 8: QUEUE DSA PROGRAMS
// ==========================================

// Program 1: Queue Implementation using Array
class Queue {
    constructor() {
        this.items = [];
    }
    
    // Enqueue (add to rear)
    enqueue(element) {
        this.items.push(element);
    }
    
    // Dequeue (remove from front)
    dequeue() {
        if (this.isEmpty()) return null;
        return this.items.shift();
    }
    
    // Front element
    front() {
        if (this.isEmpty()) return null;
        return this.items[0];
    }
    
    // Check if empty
    isEmpty() {
        return this.items.length === 0;
    }
    
    // Get size
    size() {
        return this.items.length;
    }
    
    // Display queue
    display() {
        return [...this.items];
    }
}

// Program 2: Circular Queue Implementation
class CircularQueue {
    constructor(capacity) {
        this.items = new Array(capacity);
        this.capacity = capacity;
        this.front = 0;
        this.rear = -1;
        this.count = 0;
    }
    
    enqueue(element) {
        if (this.isFull()) return false;
        this.rear = (this.rear + 1) % this.capacity;
        this.items[this.rear] = element;
        this.count++;
        return true;
    }
    
    dequeue() {
        if (this.isEmpty()) return null;
        const element = this.items[this.front];
        this.front = (this.front + 1) % this.capacity;
        this.count--;
        return element;
    }
    
    peek() {
        if (this.isEmpty()) return null;
        return this.items[this.front];
    }
    
    isEmpty() {
        return this.count === 0;
    }
    
    isFull() {
        return this.count === this.capacity;
    }
}

// Program 3: Priority Queue (using array)
class PriorityQueue {
    constructor() {
        this.items = [];
    }
    
    enqueue(element, priority) {
        const queueElement = { element, priority };
        let added = false;
        
        for (let i = 0; i < this.items.length; i++) {
            if (queueElement.priority < this.items[i].priority) {
                this.items.splice(i, 0, queueElement);
                added = true;
                break;
            }
        }
        
        if (!added) {
            this.items.push(queueElement);
        }
    }
    
    dequeue() {
        if (this.isEmpty()) return null;
        return this.items.shift().element;
    }
    
    front() {
        if (this.isEmpty()) return null;
        return this.items[0].element;
    }
    
    isEmpty() {
        return this.items.length === 0;
    }
}

// Program 4: Deque (Double Ended Queue)
class Deque {
    constructor() {
        this.items = [];
    }
    
    addFront(element) {
        this.items.unshift(element);
    }
    
    addRear(element) {
        this.items.push(element);
    }
    
    removeFront() {
        if (this.isEmpty()) return null;
        return this.items.shift();
    }
    
    removeRear() {
        if (this.isEmpty()) return null;
        return this.items.pop();
    }
    
    peekFront() {
        if (this.isEmpty()) return null;
        return this.items[0];
    }
    
    peekRear() {
        if (this.isEmpty()) return null;
        return this.items[this.items.length - 1];
    }
    
    isEmpty() {
        return this.items.length === 0;
    }
    
    size() {
        return this.items.length;
    }
}

// Program 5: Generate Binary Numbers from 1 to N
function generateBinaryNumbers(n) {
    const result = [];
    const queue = new Queue();
    queue.enqueue('1');
    
    for (let i = 0; i < n; i++) {
        const binary = queue.dequeue();
        result.push(binary);
        queue.enqueue(binary + '0');
        queue.enqueue(binary + '1');
    }
    
    return result;
}

// Program 6: Reverse Queue
function reverseQueue(queue) {
    const stack = [];
    while (!queue.isEmpty()) {
        stack.push(queue.dequeue());
    }
    while (stack.length > 0) {
        queue.enqueue(stack.pop());
    }
    return queue;
}

// Program 7: First Non-Repeating Character in Stream
function firstNonRepeating(stream) {
    const queue = [];
    const charCount = {};
    const result = [];
    
    for (let char of stream) {
        charCount[char] = (charCount[char] || 0) + 1;
        queue.push(char);
        
        while (queue.length > 0 && charCount[queue[0]] > 1) {
            queue.shift();
        }
        
        result.push(queue.length > 0 ? queue[0] : '#');
    }
    
    return result;
}

// Program 8: Sliding Window Maximum
function slidingWindowMaximum(arr, k) {
    const result = [];
    const deque = [];
    
    for (let i = 0; i < arr.length; i++) {
        // Remove indices outside window
        while (deque.length > 0 && deque[0] <= i - k) {
            deque.shift();
        }
        
        // Remove indices with smaller values
        while (deque.length > 0 && arr[deque[deque.length - 1]] < arr[i]) {
            deque.pop();
        }
        
        deque.push(i);
        
        if (i >= k - 1) {
            result.push(arr[deque[0]]);
        }
    }
    
    return result;
}

// Program 9: Interleave Queue Elements
function interleaveQueue(queue) {
    if (queue.size() % 2 !== 0) return;
    
    const stack = [];
    const halfSize = queue.size() / 2;
    
    // Move first half to stack
    for (let i = 0; i < halfSize; i++) {
        stack.push(queue.dequeue());
    }
    
    // Enqueue stack back to queue
    while (stack.length > 0) {
        queue.enqueue(stack.pop());
    }
    
    // Move first half to rear
    for (let i = 0; i < halfSize; i++) {
        queue.enqueue(queue.dequeue());
    }
    
    // Move first half to stack again
    for (let i = 0; i < halfSize; i++) {
        stack.push(queue.dequeue());
    }
    
    // Interleave
    while (stack.length > 0) {
        queue.enqueue(stack.pop());
        queue.enqueue(queue.dequeue());
    }
    
    return queue;
}

// Program 10: Queue using Two Stacks
class QueueUsingStacks {
    constructor() {
        this.stack1 = [];
        this.stack2 = [];
    }
    
    enqueue(element) {
        this.stack1.push(element);
    }
    
    dequeue() {
        if (this.stack2.length === 0) {
            while (this.stack1.length > 0) {
                this.stack2.push(this.stack1.pop());
            }
        }
        return this.stack2.pop();
    }
    
    front() {
        if (this.stack2.length === 0) {
            while (this.stack1.length > 0) {
                this.stack2.push(this.stack1.pop());
            }
        }
        return this.stack2[this.stack2.length - 1];
    }
    
    isEmpty() {
        return this.stack1.length === 0 && this.stack2.length === 0;
    }
}

// Test cases
console.log("Day 8 - Queue Programs:");
const queue = new Queue();
queue.enqueue(1); queue.enqueue(2); queue.enqueue(3);
console.log("Queue:", queue.display());
console.log("Dequeue:", queue.dequeue());
console.log("Front:", queue.front());

const cq = new CircularQueue(5);
cq.enqueue(1); cq.enqueue(2); cq.enqueue(3);
console.log("Circular Queue Peek:", cq.peek());

const pq = new PriorityQueue();
pq.enqueue('B', 2); pq.enqueue('A', 1); pq.enqueue('C', 3);
console.log("Priority Queue Dequeue:", pq.dequeue());

console.log("Binary Numbers:", generateBinaryNumbers(5));
console.log("First Non-Repeating:", firstNonRepeating("aabcbc"));
console.log("Sliding Window Max:", slidingWindowMaximum([1, 3, -1, -3, 5, 3, 6, 7], 3));
