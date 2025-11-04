// ==========================================
// DAY 2 - PROGRAM 11: Replace All Occurrences
// ==========================================

function replaceAll(str, oldSub, newSub) {
    return str.split(oldSub).join(newSub);
}

// Alternative: Using replace with regex
function replaceAllRegex(str, oldSub, newSub) {
    return str.replace(new RegExp(oldSub, 'g'), newSub);
}

// Test cases
console.log("=== Day 2 - Program 11: Replace All Occurrences ===");
console.log("Input: 'hello hello', 'hello', 'hi'");
console.log("Output:", replaceAll("hello hello", "hello", "hi")); // "hi hi"
console.log("Input: 'apple apple orange', 'apple', 'banana'");
console.log("Output:", replaceAll("apple apple orange", "apple", "banana")); // "banana banana orange"
console.log("Regex method:", replaceAllRegex("hello hello", "hello", "hi")); // "hi hi"

