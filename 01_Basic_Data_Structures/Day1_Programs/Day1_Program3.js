// ==========================================
// DAY 1 - PROGRAM 3: Find Sum of All Elements
// ==========================================

function arraySum(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }
    return sum;
}

// Test cases
console.log("=== Day 1 - Program 3: Find Sum of All Elements ===");
console.log("Input: [1, 2, 3, 4, 5]");
console.log("Output:", arraySum([1, 2, 3, 4, 5])); // 15
console.log("Input: [10, 20, 30]");
console.log("Output:", arraySum([10, 20, 30])); // 60
console.log("Input: []");
console.log("Output:", arraySum([])); // 0

