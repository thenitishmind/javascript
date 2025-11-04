// ==========================================
// DAY 2 - PROGRAM 8: Capitalize First Letter of Each Word
// ==========================================

function capitalizeWords(str) {
    return str.split(' ').map(word => 
        word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
    ).join(' ');
}

// Test cases
console.log("=== Day 2 - Program 8: Capitalize First Letter of Each Word ===");
console.log("Input: 'hello world'");
console.log("Output:", capitalizeWords("hello world")); // "Hello World"
console.log("Input: 'javascript is awesome'");
console.log("Output:", capitalizeWords("javascript is awesome")); // "Javascript Is Awesome"

