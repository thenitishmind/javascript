// ==========================================
// DAY 2 - PROGRAM 10: Check if String Contains Substring
// ==========================================

function containsSubstring(str, substring) {
    return str.includes(substring);
}

// Alternative: Manual implementation
function containsSubstringAlternative(str, substring) {
    if (substring.length > str.length) return false;
    for (let i = 0; i <= str.length - substring.length; i++) {
        if (str.slice(i, i + substring.length) === substring) {
            return true;
        }
    }
    return false;
}

// Test cases
console.log("=== Day 2 - Program 10: Check if String Contains Substring ===");
console.log("Input: 'javascript', 'script'");
console.log("Output:", containsSubstring("javascript", "script")); // true
console.log("Input: 'hello', 'world'");
console.log("Output:", containsSubstring("hello", "world")); // false
console.log("Alternative method:", containsSubstringAlternative("javascript", "script")); // true

