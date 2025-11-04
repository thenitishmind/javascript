// ==========================================
// DAY 45: IN-PLACE REVERSAL PATTERN
// ==========================================

class ListNode {
    constructor(val) {
        this.val = val;
        this.next = null;
    }
}

// Project 1: Reverse Linked List
function reverseList(head) {
    let prev = null;
    let current = head;
    
    while (current) {
        const next = current.next;
        current.next = prev;
        prev = current;
        current = next;
    }
    
    return prev;
}

// Project 2: Reverse Nodes in K-Group
function reverseKGroup(head, k) {
    if (!head || k === 1) return head;
    
    const dummy = new ListNode(0);
    dummy.next = head;
    let prev = dummy;
    
    while (prev) {
        prev = reverseNextK(prev, k);
    }
    
    return dummy.next;
}

function reverseNextK(prev, k) {
    let last = prev;
    for (let i = 0; i < k + 1; i++) {
        last = last.next;
        if (i !== k && !last) return null;
    }
    
    const tail = prev.next;
    let current = prev.next.next;
    
    while (current !== last) {
        const next = current.next;
        current.next = prev.next;
        prev.next = current;
        tail.next = next;
        current = next;
    }
    
    return tail;
}

console.log("Day 45 - In-Place Reversal Pattern");
