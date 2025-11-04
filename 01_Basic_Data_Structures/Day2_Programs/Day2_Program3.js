// ==========================================
// DAY 2 - PROGRAM 3: Count Vowels and Consonants
// ==========================================

function countVowelsConsonants(str) {
    const vowels = 'aeiouAEIOU';
    let vowelCount = 0;
    let consonantCount = 0;
    for (let char of str) {
        if ((char >= 'a' && char <= 'z') || (char >= 'A' && char <= 'Z')) {
            if (vowels.includes(char)) {
                vowelCount++;
            } else {
                consonantCount++;
            }
        }
    }
    return { vowels: vowelCount, consonants: consonantCount };
}

// Test cases
console.log("=== Day 2 - Program 3: Count Vowels and Consonants ===");
console.log("Input: 'Hello World'");
console.log("Output:", countVowelsConsonants("Hello World")); // { vowels: 3, consonants: 7 }
console.log("Input: 'JavaScript'");
console.log("Output:", countVowelsConsonants("JavaScript")); // { vowels: 3, consonants: 7 }

