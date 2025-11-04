// ==========================================
// DAY 2 - PROGRAM 2: Check if String is Palindrome
// ==========================================

function isPalindrome(str) {
    const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, '');
    return cleaned === cleaned.split('').reverse().join('');
}

// Test cases
console.log("=== Day 2 - Program 2: Check if String is Palindrome ===");
console.log("Input: 'racecar'");
console.log("Output:", isPalindrome("racecar")); // true
console.log("Input: 'A man a plan a canal Panama'");
console.log("Output:", isPalindrome("A man a plan a canal Panama")); // true
console.log("Input: 'hello'");
console.log("Output:", isPalindrome("hello")); // false

