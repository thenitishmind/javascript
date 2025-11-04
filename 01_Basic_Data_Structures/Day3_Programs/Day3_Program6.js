// ==========================================
// DAY 3 - PROGRAM 6: Find Two Sum (Indices)
// ==========================================

function twoSum(arr, target) {
    const map = new Map();
    for (let i = 0; i < arr.length; i++) {
        const complement = target - arr[i];
        if (map.has(complement)) {
            return [map.get(complement), i];
        }
        map.set(arr[i], i);
    }
    return null;
}

// Test cases
console.log("=== Day 3 - Program 6: Find Two Sum (Indices) ===");
console.log("Input: [2, 7, 11, 15], target = 9");
console.log("Output:", twoSum([2, 7, 11, 15], 9)); // [0, 1]
console.log("Input: [3, 2, 4], target = 6");
console.log("Output:", twoSum([3, 2, 4], 6)); // [1, 2]
console.log("Input: [3, 3], target = 6");
console.log("Output:", twoSum([3, 3], 6)); // [0, 1]

