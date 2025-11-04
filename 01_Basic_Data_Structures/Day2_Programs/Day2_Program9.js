// ==========================================
// DAY 2 - PROGRAM 9: Find Character Frequency
// ==========================================

function charFrequency(str) {
    const frequency = {};
    for (let char of str) {
        frequency[char] = (frequency[char] || 0) + 1;
    }
    return frequency;
}

// Test cases
console.log("=== Day 2 - Program 9: Find Character Frequency ===");
console.log("Input: 'hello'");
console.log("Output:", charFrequency("hello"));
// { h: 1, e: 1, l: 2, o: 1 }
console.log("Input: 'programming'");
console.log("Output:", charFrequency("programming"));

