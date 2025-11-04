// ==========================================
// DAY 2 - PROGRAM 5: Find Longest Word
// ==========================================

function longestWord(str) {
    const words = str.split(/\s+/);
    let longest = '';
    for (let word of words) {
        if (word.length > longest.length) {
            longest = word;
        }
    }
    return longest;
}

// Test cases
console.log("=== Day 2 - Program 5: Find Longest Word ===");
console.log("Input: 'The quick brown fox jumps'");
console.log("Output:", longestWord("The quick brown fox jumps")); // "jumps"
console.log("Input: 'JavaScript is awesome'");
console.log("Output:", longestWord("JavaScript is awesome")); // "JavaScript"

