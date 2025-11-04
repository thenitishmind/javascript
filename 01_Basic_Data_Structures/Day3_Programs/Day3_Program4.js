// ==========================================
// DAY 3 - PROGRAM 4: Find All Duplicates in Array
// ==========================================

function findAllDuplicates(arr) {
    const seen = new Set();
    const duplicates = new Set();
    for (let num of arr) {
        if (seen.has(num)) {
            duplicates.add(num);
        } else {
            seen.add(num);
        }
    }
    return Array.from(duplicates);
}

// Test cases
console.log("=== Day 3 - Program 4: Find All Duplicates in Array ===");
console.log("Input: [1, 2, 2, 3, 4, 4, 5]");
console.log("Output:", findAllDuplicates([1, 2, 2, 3, 4, 4, 5])); // [2, 4]
console.log("Input: [1, 2, 3, 4, 5]");
console.log("Output:", findAllDuplicates([1, 2, 3, 4, 5])); // []

