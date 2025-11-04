// ==========================================
// DAY 1 - PROGRAM 9: Remove Duplicates from Array
// ==========================================

function removeDuplicates(arr) {
    return [...new Set(arr)];
}

// Alternative implementation without Set
function removeDuplicatesAlternative(arr) {
    const seen = {};
    const result = [];
    for (let element of arr) {
        if (!seen[element]) {
            seen[element] = true;
            result.push(element);
        }
    }
    return result;
}

// Test cases
console.log("=== Day 1 - Program 9: Remove Duplicates from Array ===");
console.log("Input: [1, 2, 2, 3, 4, 4, 5]");
console.log("Output (Set method):", removeDuplicates([1, 2, 2, 3, 4, 4, 5])); // [1, 2, 3, 4, 5]
console.log("Output (Alternative):", removeDuplicatesAlternative([1, 2, 2, 3, 4, 4, 5])); // [1, 2, 3, 4, 5]
console.log("Input: [1, 1, 1, 1]");
console.log("Output:", removeDuplicates([1, 1, 1, 1])); // [1]

