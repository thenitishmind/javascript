// ==========================================
// DAY 2 - PROGRAM 1: Reverse a String
// ==========================================

function reverseString(str) {
    return str.split('').reverse().join('');
}

// Alternative implementation without built-in methods
function reverseStringAlternative(str) {
    let reversed = '';
    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }
    return reversed;
}

// Test cases
console.log("=== Day 2 - Program 1: Reverse a String ===");
console.log("Input: 'hello'");
console.log("Output:", reverseString("hello")); // "olleh"
console.log("Input: 'JavaScript'");
console.log("Output:", reverseString("JavaScript")); // "tpircSavaJ"
console.log("Alternative method:", reverseStringAlternative("hello")); // "olleh"

