// ==========================================
// DAY 1 - PROGRAM 10: Find Frequency of Each Element
// ==========================================

function elementFrequency(arr) {
    const frequency = {};
    for (let element of arr) {
        frequency[element] = (frequency[element] || 0) + 1;
    }
    return frequency;
}

// Test cases
console.log("=== Day 1 - Program 10: Find Frequency of Each Element ===");
console.log("Input: [1, 2, 2, 3, 3, 3, 4]");
console.log("Output:", elementFrequency([1, 2, 2, 3, 3, 3, 4]));
// { 1: 1, 2: 2, 3: 3, 4: 1 }
console.log("Input: ['a', 'b', 'a', 'c', 'b', 'a']");
console.log("Output:", elementFrequency(['a', 'b', 'a', 'c', 'b', 'a']));
// { a: 3, b: 2, c: 1 }

