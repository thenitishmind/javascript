// ==========================================
// DAY 3 - PROGRAM 3: Find Missing Number in Array (1 to n)
// ==========================================

function findMissingNumber(arr, n) {
    const expectedSum = (n * (n + 1)) / 2;
    const actualSum = arr.reduce((sum, num) => sum + num, 0);
    return expectedSum - actualSum;
}

// Test cases
console.log("=== Day 3 - Program 3: Find Missing Number in Array ===");
console.log("Input: [1, 2, 4, 5], n = 5");
console.log("Output:", findMissingNumber([1, 2, 4, 5], 5)); // 3
console.log("Input: [1, 2, 3, 4, 6, 7, 8], n = 8");
console.log("Output:", findMissingNumber([1, 2, 3, 4, 6, 7, 8], 8)); // 5

