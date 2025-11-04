// ==========================================
// DAY 3 - PROGRAM 8: Find All Pairs with Given Sum
// ==========================================

function findAllPairs(arr, target) {
    const pairs = [];
    const seen = new Set();
    for (let num of arr) {
        const complement = target - num;
        if (seen.has(complement)) {
            pairs.push([complement, num]);
        }
        seen.add(num);
    }
    return pairs;
}

// Test cases
console.log("=== Day 3 - Program 8: Find All Pairs with Given Sum ===");
console.log("Input: [1, 2, 3, 4, 5], target = 6");
console.log("Output:", findAllPairs([1, 2, 3, 4, 5], 6)); // [[1, 5], [2, 4]]
console.log("Input: [2, 4, 6, 8], target = 10");
console.log("Output:", findAllPairs([2, 4, 6, 8], 10)); // [[2, 8], [4, 6]]

