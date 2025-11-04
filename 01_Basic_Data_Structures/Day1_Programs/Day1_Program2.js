// ==========================================
// DAY 1 - PROGRAM 2: Find Minimum Element in Array
// ==========================================

function findMin(arr) {
    if (arr.length === 0) return null;
    let min = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] < min) {
            min = arr[i];
        }
    }
    return min;
}

// Test cases
console.log("=== Day 1 - Program 2: Find Minimum Element ===");
console.log("Input: [1, 5, 3, 9, 2]");
console.log("Output:", findMin([1, 5, 3, 9, 2])); // 1
console.log("Input: [10, 20, 30, 5]");
console.log("Output:", findMin([10, 20, 30, 5])); // 5
console.log("Input: []");
console.log("Output:", findMin([])); // null

