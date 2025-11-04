// ==========================================
// DAY 1 - PROGRAM 5: Search Element in Array (Linear Search)
// ==========================================

function linearSearch(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) {
            return i;
        }
    }
    return -1;
}

// Test cases
console.log("=== Day 1 - Program 5: Linear Search ===");
console.log("Input: [1, 2, 3, 4, 5], Target: 3");
console.log("Output (index):", linearSearch([1, 2, 3, 4, 5], 3)); // 2
console.log("Input: [1, 2, 3, 4, 5], Target: 6");
console.log("Output (index):", linearSearch([1, 2, 3, 4, 5], 6)); // -1
console.log("Input: [10, 20, 30], Target: 20");
console.log("Output (index):", linearSearch([10, 20, 30], 20)); // 1

