// ==========================================
// DAY 1 - PROGRAM 4: Find Average of Array Elements
// ==========================================

function arrayAverage(arr) {
    if (arr.length === 0) return 0;
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }
    return sum / arr.length;
}

// Test cases
console.log("=== Day 1 - Program 4: Find Average of Array Elements ===");
console.log("Input: [1, 2, 3, 4, 5]");
console.log("Output:", arrayAverage([1, 2, 3, 4, 5])); // 3
console.log("Input: [10, 20, 30, 40]");
console.log("Output:", arrayAverage([10, 20, 30, 40])); // 25
console.log("Input: []");
console.log("Output:", arrayAverage([])); // 0

