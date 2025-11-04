// ==========================================
// DAY 48: SEGMENT TREE
// ==========================================

// Project 1: Segment Tree for Range Sum
class SegmentTree {
    constructor(arr) {
        this.n = arr.length;
        this.tree = Array(4 * this.n).fill(0);
        this.arr = arr;
        this.build(0, 0, this.n - 1);
    }
    
    build(node, start, end) {
        if (start === end) {
            this.tree[node] = this.arr[start];
            return;
        }
        
        const mid = Math.floor((start + end) / 2);
        this.build(2 * node + 1, start, mid);
        this.build(2 * node + 2, mid + 1, end);
        
        this.tree[node] = this.tree[2 * node + 1] + this.tree[2 * node + 2];
    }
    
    update(node, start, end, idx, val) {
        if (start === end) {
            this.arr[idx] = val;
            this.tree[node] = val;
            return;
        }
        
        const mid = Math.floor((start + end) / 2);
        if (idx <= mid) {
            this.update(2 * node + 1, start, mid, idx, val);
        } else {
            this.update(2 * node + 2, mid + 1, end, idx, val);
        }
        
        this.tree[node] = this.tree[2 * node + 1] + this.tree[2 * node + 2];
    }
    
    query(node, start, end, l, r) {
        if (r < start || end < l) return 0;
        if (l <= start && end <= r) return this.tree[node];
        
        const mid = Math.floor((start + end) / 2);
        return this.query(2 * node + 1, start, mid, l, r) +
               this.query(2 * node + 2, mid + 1, end, l, r);
    }
}

// Project 2: Range Sum Query - Mutable
class NumArray {
    constructor(nums) {
        this.segTree = new SegmentTree(nums);
    }
    
    update(index, val) {
        this.segTree.update(0, 0, this.segTree.n - 1, index, val);
    }
    
    sumRange(left, right) {
        return this.segTree.query(0, 0, this.segTree.n - 1, left, right);
    }
}

console.log("Day 48 - Segment Tree");
