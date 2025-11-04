// ==========================================
// DAY 6: LINKED LIST DSA PROGRAMS
// ==========================================

// Node class for Linked List
class ListNode {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

// Program 1: Create and Display Linked List
class LinkedList {
    constructor() {
        this.head = null;
    }
    
    // Add node at end
    append(data) {
        const newNode = new ListNode(data);
        if (!this.head) {
            this.head = newNode;
            return;
        }
        let current = this.head;
        while (current.next) {
            current = current.next;
        }
        current.next = newNode;
    }
    
    // Add node at beginning
    prepend(data) {
        const newNode = new ListNode(data);
        newNode.next = this.head;
        this.head = newNode;
    }
    
    // Display all nodes
    display() {
        const result = [];
        let current = this.head;
        while (current) {
            result.push(current.data);
            current = current.next;
        }
        return result;
    }
    
    // Program 2: Find Length of Linked List
    length() {
        let count = 0;
        let current = this.head;
        while (current) {
            count++;
            current = current.next;
        }
        return count;
    }
    
    // Program 3: Search Element in Linked List
    search(target) {
        let current = this.head;
        let index = 0;
        while (current) {
            if (current.data === target) {
                return index;
            }
            current = current.next;
            index++;
        }
        return -1;
    }
    
    // Program 4: Delete Node by Value
    deleteByValue(data) {
        if (!this.head) return false;
        if (this.head.data === data) {
            this.head = this.head.next;
            return true;
        }
        let current = this.head;
        while (current.next) {
            if (current.next.data === data) {
                current.next = current.next.next;
                return true;
            }
            current = current.next;
        }
        return false;
    }
    
    // Program 5: Delete Node at Position
    deleteAtPosition(pos) {
        if (!this.head) return false;
        if (pos === 0) {
            this.head = this.head.next;
            return true;
        }
        let current = this.head;
        for (let i = 0; i < pos - 1 && current.next; i++) {
            current = current.next;
        }
        if (current.next) {
            current.next = current.next.next;
            return true;
        }
        return false;
    }
    
    // Program 6: Reverse Linked List
    reverse() {
        let prev = null;
        let current = this.head;
        while (current) {
            const next = current.next;
            current.next = prev;
            prev = current;
            current = next;
        }
        this.head = prev;
    }
    
    // Program 7: Find Middle Element
    findMiddle() {
        if (!this.head) return null;
        let slow = this.head;
        let fast = this.head;
        while (fast && fast.next) {
            slow = slow.next;
            fast = fast.next.next;
        }
        return slow.data;
    }
    
    // Program 8: Detect Cycle (Floyd's Algorithm)
    hasCycle() {
        if (!this.head) return false;
        let slow = this.head;
        let fast = this.head;
        while (fast && fast.next) {
            slow = slow.next;
            fast = fast.next.next;
            if (slow === fast) return true;
        }
        return false;
    }
    
    // Program 9: Get Nth Node from End
    getNthFromEnd(n) {
        if (!this.head || n <= 0) return null;
        let first = this.head;
        let second = this.head;
        
        for (let i = 0; i < n; i++) {
            if (!first) return null;
            first = first.next;
        }
        
        while (first) {
            first = first.next;
            second = second.next;
        }
        return second.data;
    }
    
    // Program 10: Remove Duplicates from Sorted List
    removeDuplicates() {
        if (!this.head) return;
        let current = this.head;
        while (current && current.next) {
            if (current.data === current.next.data) {
                current.next = current.next.next;
            } else {
                current = current.next;
            }
        }
    }
}

// Test cases
console.log("Day 6 - Linked List Programs:");
const list = new LinkedList();
list.append(1);
list.append(2);
list.append(3);
list.append(4);
list.append(5);

console.log("Display:", list.display());
console.log("Length:", list.length());
console.log("Search 3:", list.search(3));
list.deleteByValue(3);
console.log("After delete 3:", list.display());
list.prepend(0);
console.log("After prepend 0:", list.display());
console.log("Middle:", list.findMiddle());
console.log("3rd from end:", list.getNthFromEnd(3));
list.reverse();
console.log("Reversed:", list.display());
