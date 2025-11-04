// ==========================================
// DAY 1 - PROGRAM 8: Find Second Largest Element
// ==========================================

function secondLargest(arr) {
    if (arr.length < 2) return null;
    let first = -Infinity;
    let second = -Infinity;
    for (let num of arr) {
        if (num > first) {
            second = first;
            first = num;
        } else if (num > second && num !== first) {
            second = num;
        }
    }
    return second === -Infinity ? null : second;
}

// Test cases
console.log("=== Day 1 - Program 8: Find Second Largest Element ===");
console.log("Input: [1, 5, 3, 9, 2]");
console.log("Output:", secondLargest([1, 5, 3, 9, 2])); // 5
console.log("Input: [10, 20, 30, 5]");
console.log("Output:", secondLargest([10, 20, 30, 5])); // 20
console.log("Input: [5, 5, 5, 5]");
console.log("Output:", secondLargest([5, 5, 5, 5])); // null

