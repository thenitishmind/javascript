// ==========================================
// DAY 2 - PROGRAM 12: Count Occurrences of Substring
// ==========================================

function countSubstringOccurrences(str, substring) {
    let count = 0;
    let index = 0;
    while ((index = str.indexOf(substring, index)) !== -1) {
        count++;
        index += substring.length;
    }
    return count;
}

// Test cases
console.log("=== Day 2 - Program 12: Count Occurrences of Substring ===");
console.log("Input: 'ababab', 'ab'");
console.log("Output:", countSubstringOccurrences("ababab", "ab")); // 3
console.log("Input: 'hello world hello', 'hello'");
console.log("Output:", countSubstringOccurrences("hello world hello", "hello")); // 2
console.log("Input: 'javascript', 'java'");
console.log("Output:", countSubstringOccurrences("javascript", "java")); // 1

