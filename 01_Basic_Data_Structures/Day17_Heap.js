// ==========================================
// DAY 17: HEAP DSA PROGRAMS
// ==========================================

// Program 1: Min Heap Implementation
class MinHeap {
    constructor() {
        this.heap = [];
    }
    
    parent(index) {
        return Math.floor((index - 1) / 2);
    }
    
    leftChild(index) {
        return 2 * index + 1;
    }
    
    rightChild(index) {
        return 2 * index + 2;
    }
    
    swap(i, j) {
        [this.heap[i], this.heap[j]] = [this.heap[j], this.heap[i]];
    }
    
    insert(value) {
        this.heap.push(value);
        this.heapifyUp();
    }
    
    heapifyUp() {
        let index = this.heap.length - 1;
        while (index > 0 && this.heap[this.parent(index)] > this.heap[index]) {
            this.swap(index, this.parent(index));
            index = this.parent(index);
        }
    }
    
    extractMin() {
        if (this.heap.length === 0) return null;
        if (this.heap.length === 1) return this.heap.pop();
        
        const min = this.heap[0];
        this.heap[0] = this.heap.pop();
        this.heapifyDown();
        return min;
    }
    
    heapifyDown() {
        let index = 0;
        while (this.leftChild(index) < this.heap.length) {
            let smallerChild = this.leftChild(index);
            if (this.rightChild(index) < this.heap.length &&
                this.heap[this.rightChild(index)] < this.heap[this.leftChild(index)]) {
                smallerChild = this.rightChild(index);
            }
            
            if (this.heap[index] < this.heap[smallerChild]) break;
            
            this.swap(index, smallerChild);
            index = smallerChild;
        }
    }
    
    peek() {
        return this.heap[0] || null;
    }
    
    size() {
        return this.heap.length;
    }
    
    isEmpty() {
        return this.heap.length === 0;
    }
}

// Program 2: Max Heap Implementation
class MaxHeap {
    constructor() {
        this.heap = [];
    }
    
    parent(index) {
        return Math.floor((index - 1) / 2);
    }
    
    leftChild(index) {
        return 2 * index + 1;
    }
    
    rightChild(index) {
        return 2 * index + 2;
    }
    
    swap(i, j) {
        [this.heap[i], this.heap[j]] = [this.heap[j], this.heap[i]];
    }
    
    insert(value) {
        this.heap.push(value);
        this.heapifyUp();
    }
    
    heapifyUp() {
        let index = this.heap.length - 1;
        while (index > 0 && this.heap[this.parent(index)] < this.heap[index]) {
            this.swap(index, this.parent(index));
            index = this.parent(index);
        }
    }
    
    extractMax() {
        if (this.heap.length === 0) return null;
        if (this.heap.length === 1) return this.heap.pop();
        
        const max = this.heap[0];
        this.heap[0] = this.heap.pop();
        this.heapifyDown();
        return max;
    }
    
    heapifyDown() {
        let index = 0;
        while (this.leftChild(index) < this.heap.length) {
            let largerChild = this.leftChild(index);
            if (this.rightChild(index) < this.heap.length &&
                this.heap[this.rightChild(index)] > this.heap[this.leftChild(index)]) {
                largerChild = this.rightChild(index);
            }
            
            if (this.heap[index] > this.heap[largerChild]) break;
            
            this.swap(index, largerChild);
            index = largerChild;
        }
    }
    
    peek() {
        return this.heap[0] || null;
    }
}

// Program 3: Heap Sort
function heapSort(arr) {
    const n = arr.length;
    
    // Build max heap
    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
        heapify(arr, n, i);
    }
    
    // Extract elements from heap
    for (let i = n - 1; i > 0; i--) {
        [arr[0], arr[i]] = [arr[i], arr[0]];
        heapify(arr, i, 0);
    }
    
    return arr;
}

function heapify(arr, n, i) {
    let largest = i;
    const left = 2 * i + 1;
    const right = 2 * i + 2;
    
    if (left < n && arr[left] > arr[largest]) {
        largest = left;
    }
    
    if (right < n && arr[right] > arr[largest]) {
        largest = right;
    }
    
    if (largest !== i) {
        [arr[i], arr[largest]] = [arr[largest], arr[i]];
        heapify(arr, n, largest);
    }
}

// Program 4: Find Kth Largest Element
function findKthLargest(nums, k) {
    const minHeap = new MinHeap();
    
    for (let num of nums) {
        minHeap.insert(num);
        if (minHeap.size() > k) {
            minHeap.extractMin();
        }
    }
    
    return minHeap.peek();
}

// Program 5: Find Kth Smallest Element
function findKthSmallest(nums, k) {
    const maxHeap = new MaxHeap();
    
    for (let num of nums) {
        maxHeap.insert(num);
        if (maxHeap.size() > k) {
            maxHeap.extractMax();
        }
    }
    
    return maxHeap.peek();
}

// Program 6: Merge K Sorted Arrays
function mergeKSortedArrays(arrays) {
    const minHeap = new MinHeap();
    const result = [];
    const indices = new Array(arrays.length).fill(0);
    
    // Initialize heap with first element of each array
    for (let i = 0; i < arrays.length; i++) {
        if (arrays[i].length > 0) {
            minHeap.insert({ value: arrays[i][0], arrayIndex: i, elementIndex: 0 });
        }
    }
    
    while (!minHeap.isEmpty()) {
        const { value, arrayIndex, elementIndex } = minHeap.extractMin();
        result.push(value);
        
        const nextIndex = elementIndex + 1;
        if (nextIndex < arrays[arrayIndex].length) {
            minHeap.insert({
                value: arrays[arrayIndex][nextIndex],
                arrayIndex: arrayIndex,
                elementIndex: nextIndex
            });
        }
    }
    
    return result;
}

// Program 7: Top K Frequent Elements
function topKFrequent(nums, k) {
    const frequency = new Map();
    for (let num of nums) {
        frequency.set(num, (frequency.get(num) || 0) + 1);
    }
    
    const minHeap = new MinHeap();
    for (let [num, freq] of frequency) {
        minHeap.insert({ value: num, frequency: freq });
        if (minHeap.size() > k) {
            minHeap.extractMin();
        }
    }
    
    const result = [];
    while (!minHeap.isEmpty()) {
        result.push(minHeap.extractMin().value);
    }
    return result.reverse();
}

// Program 8: K Closest Points to Origin
function kClosestPoints(points, k) {
    const maxHeap = new MaxHeap();
    
    for (let point of points) {
        const distance = point[0] * point[0] + point[1] * point[1];
        maxHeap.insert({ point, distance });
        
        if (maxHeap.size() > k) {
            maxHeap.extractMax();
        }
    }
    
    const result = [];
    while (!maxHeap.isEmpty()) {
        result.push(maxHeap.extractMax().point);
    }
    return result;
}

// Program 9: Connect Ropes with Minimum Cost
function connectRopes(ropes) {
    const minHeap = new MinHeap();
    
    for (let rope of ropes) {
        minHeap.insert(rope);
    }
    
    let totalCost = 0;
    
    while (minHeap.size() > 1) {
        const first = minHeap.extractMin();
        const second = minHeap.extractMin();
        const cost = first + second;
        totalCost += cost;
        minHeap.insert(cost);
    }
    
    return totalCost;
}

// Program 10: Median from Data Stream
class MedianFinder {
    constructor() {
        this.maxHeap = new MaxHeap(); // Lower half
        this.minHeap = new MinHeap(); // Upper half
    }
    
    addNum(num) {
        if (this.maxHeap.isEmpty() || num <= this.maxHeap.peek()) {
            this.maxHeap.insert(num);
        } else {
            this.minHeap.insert(num);
        }
        
        // Balance heaps
        if (this.maxHeap.size() > this.minHeap.size() + 1) {
            this.minHeap.insert(this.maxHeap.extractMax());
        } else if (this.minHeap.size() > this.maxHeap.size() + 1) {
            this.maxHeap.insert(this.minHeap.extractMin());
        }
    }
    
    findMedian() {
        if (this.maxHeap.size() > this.minHeap.size()) {
            return this.maxHeap.peek();
        } else if (this.minHeap.size() > this.maxHeap.size()) {
            return this.minHeap.peek();
        } else {
            return (this.maxHeap.peek() + this.minHeap.peek()) / 2;
        }
    }
}

// Test cases
console.log("Day 17 - Heap Programs:");
const minHeap = new MinHeap();
minHeap.insert(5); minHeap.insert(3); minHeap.insert(8); minHeap.insert(1);
console.log("Min Heap:", minHeap.extractMin(), minHeap.extractMin());

const maxHeap = new MaxHeap();
maxHeap.insert(5); maxHeap.insert(3); maxHeap.insert(8); maxHeap.insert(1);
console.log("Max Heap:", maxHeap.extractMax(), maxHeap.extractMax());

console.log("Heap Sort:", heapSort([12, 11, 13, 5, 6, 7]));
console.log("Kth Largest:", findKthLargest([3, 2, 1, 5, 6, 4], 2));
console.log("Kth Smallest:", findKthSmallest([7, 10, 4, 3, 20, 15], 3));
console.log("Top K Frequent:", topKFrequent([1, 1, 1, 2, 2, 3], 2));

const medianFinder = new MedianFinder();
medianFinder.addNum(1); medianFinder.addNum(2); medianFinder.addNum(3);
console.log("Median:", medianFinder.findMedian());
