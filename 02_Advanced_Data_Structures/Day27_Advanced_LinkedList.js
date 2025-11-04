// ==========================================
// DAY 27: ADVANCED LINKED LIST - PROJECT SET 1
// ==========================================

class ListNode {
    constructor(val, next = null) {
        this.val = val;
        this.next = next;
    }
}

// Project 1: Merge Two Sorted Lists
function mergeTwoLists(list1, list2) {
    const dummy = new ListNode(0);
    let current = dummy;
    
    while (list1 && list2) {
        if (list1.val <= list2.val) {
            current.next = list1;
            list1 = list1.next;
        } else {
            current.next = list2;
            list2 = list2.next;
        }
        current = current.next;
    }
    
    current.next = list1 || list2;
    return dummy.next;
}

// Project 2: Reverse Linked List II (Between positions)
function reverseBetween(head, left, right) {
    if (!head || left === right) return head;
    
    const dummy = new ListNode(0);
    dummy.next = head;
    let prev = dummy;
    
    for (let i = 1; i < left; i++) {
        prev = prev.next;
    }
    
    let current = prev.next;
    for (let i = 0; i < right - left; i++) {
        const next = current.next;
        current.next = next.next;
        next.next = prev.next;
        prev.next = next;
    }
    
    return dummy.next;
}

// Project 3: Copy List with Random Pointer
class Node {
    constructor(val, next = null, random = null) {
        this.val = val;
        this.next = next;
        this.random = random;
    }
}

function copyRandomList(head) {
    if (!head) return null;
    
    const map = new Map();
    let current = head;
    
    // First pass: create nodes
    while (current) {
        map.set(current, new Node(current.val));
        current = current.next;
    }
    
    // Second pass: set pointers
    current = head;
    while (current) {
        map.get(current).next = current.next ? map.get(current.next) : null;
        map.get(current).random = current.random ? map.get(current.random) : null;
        current = current.next;
    }
    
    return map.get(head);
}

// Project 4: Remove Nth Node From End
function removeNthFromEnd(head, n) {
    const dummy = new ListNode(0);
    dummy.next = head;
    
    let first = dummy;
    let second = dummy;
    
    for (let i = 0; i <= n; i++) {
        first = first.next;
    }
    
    while (first) {
        first = first.next;
        second = second.next;
    }
    
    second.next = second.next.next;
    return dummy.next;
}

// Project 5: Swap Nodes in Pairs
function swapPairs(head) {
    const dummy = new ListNode(0);
    dummy.next = head;
    let prev = dummy;
    
    while (prev.next && prev.next.next) {
        const first = prev.next;
        const second = prev.next.next;
        
        first.next = second.next;
        second.next = first;
        prev.next = second;
        
        prev = first;
    }
    
    return dummy.next;
}

// Project 6: Partition List
function partition(head, x) {
    const before = new ListNode(0);
    const after = new ListNode(0);
    let beforePtr = before;
    let afterPtr = after;
    
    while (head) {
        if (head.val < x) {
            beforePtr.next = head;
            beforePtr = beforePtr.next;
        } else {
            afterPtr.next = head;
            afterPtr = afterPtr.next;
        }
        head = head.next;
    }
    
    afterPtr.next = null;
    beforePtr.next = after.next;
    
    return before.next;
}

// Test cases
console.log("Day 27 - Advanced Linked List:");
// Test implementations
