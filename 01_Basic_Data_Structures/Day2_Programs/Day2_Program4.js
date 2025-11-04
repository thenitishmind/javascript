// ==========================================
// DAY 2 - PROGRAM 4: Count Words in String
// ==========================================

function countWords(str) {
    return str.trim().split(/\s+/).filter(word => word.length > 0).length;
}

// Test cases
console.log("=== Day 2 - Program 4: Count Words in String ===");
console.log("Input: 'Hello World from JavaScript'");
console.log("Output:", countWords("Hello World from JavaScript")); // 4
console.log("Input: '   Hello   World   '");
console.log("Output:", countWords("   Hello   World   ")); // 2
console.log("Input: ''");
console.log("Output:", countWords("")); // 0

