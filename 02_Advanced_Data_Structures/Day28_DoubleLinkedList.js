// ==========================================
// DAY 28: DOUBLY LINKED LIST - PROJECT SET 1
// ==========================================

class DoublyListNode {
    constructor(val) {
        this.val = val;
        this.next = null;
        this.prev = null;
    }
}

// Project 1: Doubly Linked List Implementation
class DoublyLinkedList {
    constructor() {
        this.head = null;
        this.tail = null;
        this.size = 0;
    }
    
    // Add at head
    addAtHead(val) {
        const newNode = new DoublyListNode(val);
        if (!this.head) {
            this.head = this.tail = newNode;
        } else {
            newNode.next = this.head;
            this.head.prev = newNode;
            this.head = newNode;
        }
        this.size++;
    }
    
    // Add at tail
    addAtTail(val) {
        const newNode = new DoublyListNode(val);
        if (!this.tail) {
            this.head = this.tail = newNode;
        } else {
            newNode.prev = this.tail;
            this.tail.next = newNode;
            this.tail = newNode;
        }
        this.size++;
    }
    
    // Add at index
    addAtIndex(index, val) {
        if (index < 0 || index > this.size) return;
        if (index === 0) {
            this.addAtHead(val);
            return;
        }
        if (index === this.size) {
            this.addAtTail(val);
            return;
        }
        
        const newNode = new DoublyListNode(val);
        let current = this.head;
        for (let i = 0; i < index; i++) {
            current = current.next;
        }
        
        newNode.next = current;
        newNode.prev = current.prev;
        current.prev.next = newNode;
        current.prev = newNode;
        this.size++;
    }
    
    // Delete at index
    deleteAtIndex(index) {
        if (index < 0 || index >= this.size) return;
        
        if (index === 0) {
            if (this.size === 1) {
                this.head = this.tail = null;
            } else {
                this.head = this.head.next;
                this.head.prev = null;
            }
        } else if (index === this.size - 1) {
            this.tail = this.tail.prev;
            this.tail.next = null;
        } else {
            let current = this.head;
            for (let i = 0; i < index; i++) {
                current = current.next;
            }
            current.prev.next = current.next;
            current.next.prev = current.prev;
        }
        this.size--;
    }
    
    // Get value at index
    get(index) {
        if (index < 0 || index >= this.size) return -1;
        let current = this.head;
        for (let i = 0; i < index; i++) {
            current = current.next;
        }
        return current.val;
    }
    
    // Display forward
    displayForward() {
        const result = [];
        let current = this.head;
        while (current) {
            result.push(current.val);
            current = current.next;
        }
        return result;
    }
    
    // Display backward
    displayBackward() {
        const result = [];
        let current = this.tail;
        while (current) {
            result.push(current.val);
            current = current.prev;
        }
        return result;
    }
}

// Project 2: LRU Cache Implementation
class LRUCache {
    constructor(capacity) {
        this.capacity = capacity;
        this.cache = new Map();
    }
    
    get(key) {
        if (!this.cache.has(key)) return -1;
        
        const value = this.cache.get(key);
        this.cache.delete(key);
        this.cache.set(key, value);
        return value;
    }
    
    put(key, value) {
        if (this.cache.has(key)) {
            this.cache.delete(key);
        } else if (this.cache.size >= this.capacity) {
            const firstKey = this.cache.keys().next().value;
            this.cache.delete(firstKey);
        }
        this.cache.set(key, value);
    }
}

// Test cases
console.log("Day 28 - Doubly Linked List:");
const dll = new DoublyLinkedList();
dll.addAtHead(1);
dll.addAtTail(2);
dll.addAtHead(0);
console.log("Forward:", dll.displayForward());
console.log("Backward:", dll.displayBackward());

const lru = new LRUCache(2);
lru.put(1, 1);
lru.put(2, 2);
console.log("Get 1:", lru.get(1));
lru.put(3, 3);
console.log("Get 2:", lru.get(2));
