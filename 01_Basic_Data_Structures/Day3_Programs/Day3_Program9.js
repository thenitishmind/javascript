// ==========================================
// DAY 3 - PROGRAM 9: Find Peak Element
// ==========================================

function findPeakElement(arr) {
    for (let i = 0; i < arr.length; i++) {
        if ((i === 0 || arr[i] >= arr[i-1]) && 
            (i === arr.length - 1 || arr[i] >= arr[i+1])) {
            return i;
        }
    }
    return -1;
}

// Test cases
console.log("=== Day 3 - Program 9: Find Peak Element ===");
console.log("Input: [1, 3, 2, 4, 5]");
console.log("Output (index):", findPeakElement([1, 3, 2, 4, 5])); // 1 or 4
console.log("Input: [1, 2, 3, 1]");
console.log("Output (index):", findPeakElement([1, 2, 3, 1])); // 2

