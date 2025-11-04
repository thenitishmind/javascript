// ==========================================
// DAY 1 - PROGRAM 1: Find Maximum Element in Array
// ==========================================

function findMax(arr) {
    if (arr.length === 0) return null;
    let max = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}

// Test cases
console.log("=== Day 1 - Program 1: Find Maximum Element ===");
console.log("Input: [1, 5, 3, 9, 2]");
console.log("Output:", findMax([1, 5, 3, 9, 2])); // 9
console.log("Input: [10, 20, 30, 5]");
console.log("Output:", findMax([10, 20, 30, 5])); // 30
console.log("Input: []");
console.log("Output:", findMax([])); // null

