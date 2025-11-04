// ==========================================
// DAY 3 - PROGRAM 7: Find Maximum Subarray Sum (Kadane's Algorithm)
// ==========================================

function maxSubarraySum(arr) {
    let maxSum = arr[0];
    let currentSum = arr[0];
    for (let i = 1; i < arr.length; i++) {
        currentSum = Math.max(arr[i], currentSum + arr[i]);
        maxSum = Math.max(maxSum, currentSum);
    }
    return maxSum;
}

// Test cases
console.log("=== Day 3 - Program 7: Maximum Subarray Sum (Kadane's Algorithm) ===");
console.log("Input: [-2, 1, -3, 4, -1, 2, 1, -5, 4]");
console.log("Output:", maxSubarraySum([-2, 1, -3, 4, -1, 2, 1, -5, 4])); // 6
console.log("Input: [1, 2, 3, 4, 5]");
console.log("Output:", maxSubarraySum([1, 2, 3, 4, 5])); // 15

