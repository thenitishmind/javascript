// ==========================================
// DAY 3 - PROGRAM 2: Merge Two Sorted Arrays
// ==========================================

function mergeSortedArrays(arr1, arr2) {
    const merged = [];
    let i = 0, j = 0;
    while (i < arr1.length && j < arr2.length) {
        if (arr1[i] <= arr2[j]) {
            merged.push(arr1[i++]);
        } else {
            merged.push(arr2[j++]);
        }
    }
    while (i < arr1.length) merged.push(arr1[i++]);
    while (j < arr2.length) merged.push(arr2[j++]);
    return merged;
}

// Test cases
console.log("=== Day 3 - Program 2: Merge Two Sorted Arrays ===");
console.log("Input: [1, 3, 5], [2, 4, 6]");
console.log("Output:", mergeSortedArrays([1, 3, 5], [2, 4, 6])); // [1, 2, 3, 4, 5, 6]
console.log("Input: [1, 2, 3], [4, 5]");
console.log("Output:", mergeSortedArrays([1, 2, 3], [4, 5])); // [1, 2, 3, 4, 5]

