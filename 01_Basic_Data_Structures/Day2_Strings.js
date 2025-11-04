// ==========================================
// DAY 2: STRING DSA PROGRAMS
// ==========================================

// Program 1: Reverse a String
function reverseString(str) {
    return str.split('').reverse().join('');
}

// Program 2: Check if String is Palindrome
function isPalindrome(str) {
    const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, '');
    return cleaned === cleaned.split('').reverse().join('');
}

// Program 3: Count Vowels and Consonants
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

// Program 4: Count Words in String
function countWords(str) {
    return str.trim().split(/\s+/).filter(word => word.length > 0).length;
}

// Program 5: Find Longest Word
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

// Program 6: Check if Two Strings are Anagrams
function areAnagrams(str1, str2) {
    const normalize = (s) => s.toLowerCase().replace(/[^a-z]/g, '').split('').sort().join('');
    return normalize(str1) === normalize(str2);
}

// Program 7: Remove Duplicate Characters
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

// Program 8: Capitalize First Letter of Each Word
function capitalizeWords(str) {
    return str.split(' ').map(word => 
        word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
    ).join(' ');
}

// Program 9: Find Character Frequency
function charFrequency(str) {
    const frequency = {};
    for (let char of str) {
        frequency[char] = (frequency[char] || 0) + 1;
    }
    return frequency;
}

// Program 10: Check if String Contains Substring
function containsSubstring(str, substring) {
    return str.includes(substring);
}

// Program 11: Replace All Occurrences
function replaceAll(str, oldSub, newSub) {
    return str.split(oldSub).join(newSub);
}

// Program 12: Count Occurrences of Substring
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
console.log("Day 2 - String Programs:");
console.log("Reversed:", reverseString("hello"));
console.log("Is Palindrome:", isPalindrome("racecar"));
console.log("Vowels/Consonants:", countVowelsConsonants("Hello World"));
console.log("Word Count:", countWords("Hello World from JavaScript"));
console.log("Longest Word:", longestWord("The quick brown fox jumps"));
console.log("Are Anagrams:", areAnagrams("listen", "silent"));
console.log("No Duplicates:", removeDuplicateChars("programming"));
console.log("Capitalized:", capitalizeWords("hello world"));
console.log("Char Frequency:", charFrequency("hello"));
console.log("Contains:", containsSubstring("javascript", "script"));
console.log("Replace All:", replaceAll("hello hello", "hello", "hi"));
console.log("Substring Count:", countSubstringOccurrences("ababab", "ab"));
