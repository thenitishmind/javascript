// ==========================================
// DAY 2 - PROGRAM 6: Check if Two Strings are Anagrams
// ==========================================

function areAnagrams(str1, str2) {
    const normalize = (s) => s.toLowerCase().replace(/[^a-z]/g, '').split('').sort().join('');
    return normalize(str1) === normalize(str2);
}

// Test cases
console.log("=== Day 2 - Program 6: Check if Two Strings are Anagrams ===");
console.log("Input: 'listen', 'silent'");
console.log("Output:", areAnagrams("listen", "silent")); // true
console.log("Input: 'hello', 'world'");
console.log("Output:", areAnagrams("hello", "world")); // false
console.log("Input: 'The Morse Code', 'Here come dots'");
console.log("Output:", areAnagrams("The Morse Code", "Here come dots")); // true

