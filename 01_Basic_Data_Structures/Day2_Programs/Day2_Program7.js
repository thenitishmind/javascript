// ==========================================
// DAY 2 - PROGRAM 7: Remove Duplicate Characters
// ==========================================

function removeDuplicateChars(str) {
    const seen = new Set();
    let result = '';
    for (let char of str) {
        if (!seen.has(char)) {
            seen.add(char);
            result += char;
        }
    }
    return result;
}

// Test cases
console.log("=== Day 2 - Program 7: Remove Duplicate Characters ===");
console.log("Input: 'programming'");
console.log("Output:", removeDuplicateChars("programming")); // "progamin"
console.log("Input: 'hello world'");
console.log("Output:", removeDuplicateChars("hello world")); // "helo wrd"

