// ==========================================
// DAY 21: STRING ALGORITHMS
// ==========================================

// Program 1: KMP Algorithm (Pattern Searching)
function kmpSearch(text, pattern) {
    const lps = computeLPS(pattern);
    const result = [];
    let i = 0, j = 0;
    
    while (i < text.length) {
        if (text[i] === pattern[j]) {
            i++;
            j++;
        }
        
        if (j === pattern.length) {
            result.push(i - j);
            j = lps[j - 1];
        } else if (i < text.length && text[i] !== pattern[j]) {
            if (j !== 0) {
                j = lps[j - 1];
            } else {
                i++;
            }
        }
    }
    
    return result;
}

function computeLPS(pattern) {
    const lps = new Array(pattern.length).fill(0);
    let len = 0;
    let i = 1;
    
    while (i < pattern.length) {
        if (pattern[i] === pattern[len]) {
            len++;
            lps[i] = len;
            i++;
        } else {
            if (len !== 0) {
                len = lps[len - 1];
            } else {
                lps[i] = 0;
                i++;
            }
        }
    }
    
    return lps;
}

// Program 2: Rabin-Karp Algorithm
function rabinKarp(text, pattern) {
    const d = 256;
    const q = 101;
    const m = pattern.length;
    const n = text.length;
    let h = 1;
    let p = 0, t = 0;
    const result = [];
    
    // Calculate h = d^(m-1) % q
    for (let i = 0; i < m - 1; i++) {
        h = (h * d) % q;
    }
    
    // Calculate hash for pattern and first window
    for (let i = 0; i < m; i++) {
        p = (d * p + pattern.charCodeAt(i)) % q;
        t = (d * t + text.charCodeAt(i)) % q;
    }
    
    // Slide pattern over text
    for (let i = 0; i <= n - m; i++) {
        if (p === t) {
            let j = 0;
            for (; j < m; j++) {
                if (text[i + j] !== pattern[j]) break;
            }
            if (j === m) {
                result.push(i);
            }
        }
        
        if (i < n - m) {
            t = (d * (t - text.charCodeAt(i) * h) + text.charCodeAt(i + m)) % q;
            if (t < 0) t = t + q;
        }
    }
    
    return result;
}

// Program 3: Longest Palindromic Substring
function longestPalindrome(s) {
    let start = 0;
    let maxLength = 1;
    
    function expandAroundCenter(left, right) {
        while (left >= 0 && right < s.length && s[left] === s[right]) {
            if (right - left + 1 > maxLength) {
                start = left;
                maxLength = right - left + 1;
            }
            left--;
            right++;
        }
    }
    
    for (let i = 0; i < s.length; i++) {
        expandAroundCenter(i, i);     // Odd length
        expandAroundCenter(i, i + 1);  // Even length
    }
    
    return s.substring(start, start + maxLength);
}

// Program 4: Longest Common Prefix
function longestCommonPrefix(strs) {
    if (strs.length === 0) return '';
    
    let prefix = strs[0];
    
    for (let i = 1; i < strs.length; i++) {
        while (strs[i].indexOf(prefix) !== 0) {
            prefix = prefix.substring(0, prefix.length - 1);
            if (prefix === '') return '';
        }
    }
    
    return prefix;
}

// Program 5: String Compression
function compressString(s) {
    if (s.length === 0) return '';
    
    let result = '';
    let count = 1;
    
    for (let i = 1; i < s.length; i++) {
        if (s[i] === s[i - 1]) {
            count++;
        } else {
            result += s[i - 1] + (count > 1 ? count : '');
            count = 1;
        }
    }
    
    result += s[s.length - 1] + (count > 1 ? count : '');
    return result;
}

// Program 6: Group Shifted Strings
function groupShiftedStrings(strs) {
    const groups = new Map();
    
    for (let str of strs) {
        let key = '';
        for (let i = 1; i < str.length; i++) {
            const diff = (str.charCodeAt(i) - str.charCodeAt(i - 1) + 26) % 26;
            key += diff + ',';
        }
        
        if (!groups.has(key)) {
            groups.set(key, []);
        }
        groups.get(key).push(str);
    }
    
    return Array.from(groups.values());
}

// Program 7: Minimum Window Substring
function minWindowSubstring(s, t) {
    const need = new Map();
    for (let char of t) {
        need.set(char, (need.get(char) || 0) + 1);
    }
    
    const window = new Map();
    let left = 0, right = 0;
    let valid = 0;
    let start = 0, minLen = Infinity;
    
    while (right < s.length) {
        const c = s[right];
        right++;
        
        if (need.has(c)) {
            window.set(c, (window.get(c) || 0) + 1);
            if (window.get(c) === need.get(c)) {
                valid++;
            }
        }
        
        while (valid === need.size) {
            if (right - left < minLen) {
                start = left;
                minLen = right - left;
            }
            
            const d = s[left];
            left++;
            
            if (need.has(d)) {
                if (window.get(d) === need.get(d)) {
                    valid--;
                }
                window.set(d, window.get(d) - 1);
            }
        }
    }
    
    return minLen === Infinity ? '' : s.substring(start, start + minLen);
}

// Program 8: Valid Parentheses
function isValidParentheses(s) {
    const stack = [];
    const pairs = {
        '(': ')',
        '{': '}',
        '[': ']'
    };
    
    for (let char of s) {
        if (pairs[char]) {
            stack.push(char);
        } else {
            if (stack.length === 0 || pairs[stack.pop()] !== char) {
                return false;
            }
        }
    }
    
    return stack.length === 0;
}

// Program 9: Remove Duplicate Letters
function removeDuplicateLetters(s) {
    const lastIndex = new Map();
    for (let i = 0; i < s.length; i++) {
        lastIndex.set(s[i], i);
    }
    
    const stack = [];
    const seen = new Set();
    
    for (let i = 0; i < s.length; i++) {
        if (seen.has(s[i])) continue;
        
        while (stack.length > 0 &&
               stack[stack.length - 1] > s[i] &&
               lastIndex.get(stack[stack.length - 1]) > i) {
            seen.delete(stack.pop());
        }
        
        stack.push(s[i]);
        seen.add(s[i]);
    }
    
    return stack.join('');
}

// Program 10: Longest Substring with At Most K Distinct Characters
function longestSubstringKDistinct(s, k) {
    const map = new Map();
    let left = 0;
    let maxLen = 0;
    
    for (let right = 0; right < s.length; right++) {
        map.set(s[right], (map.get(s[right]) || 0) + 1);
        
        while (map.size > k) {
            map.set(s[left], map.get(s[left]) - 1);
            if (map.get(s[left]) === 0) {
                map.delete(s[left]);
            }
            left++;
        }
        
        maxLen = Math.max(maxLen, right - left + 1);
    }
    
    return maxLen;
}

// Test cases
console.log("Day 21 - String Algorithms:");
console.log("KMP Search:", kmpSearch("ABABDABACDABABCABCABC", "ABABCABC"));
console.log("Rabin-Karp:", rabinKarp("GEEKS FOR GEEKS", "GEEK"));
console.log("Longest Palindrome:", longestPalindrome("babad"));
console.log("Longest Common Prefix:", longestCommonPrefix(["flower", "flow", "flight"]));
console.log("Compress String:", compressString("aabcccccaaa"));
console.log("Group Shifted:", groupShiftedStrings(["abc", "bcd", "acef", "xyz", "az", "ba", "a", "z"]));
console.log("Min Window:", minWindowSubstring("ADOBECODEBANC", "ABC"));
console.log("Valid Parentheses:", isValidParentheses("()[]{}"));
console.log("Remove Duplicate Letters:", removeDuplicateLetters("bcabc"));
console.log("K Distinct:", longestSubstringKDistinct("araaci", 2));
