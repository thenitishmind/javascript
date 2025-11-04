// ==========================================
// DAY 24: SLIDING WINDOW ALGORITHMS
// ==========================================

// Program 1: Maximum Sum Subarray of Size K
function maxSumSubarrayK(arr, k) {
    let windowSum = 0;
    let maxSum = 0;
    
    // Calculate sum of first window
    for (let i = 0; i < k; i++) {
        windowSum += arr[i];
    }
    maxSum = windowSum;
    
    // Slide window
    for (let i = k; i < arr.length; i++) {
        windowSum = windowSum - arr[i - k] + arr[i];
        maxSum = Math.max(maxSum, windowSum);
    }
    
    return maxSum;
}

// Program 2: Minimum Sum Subarray of Size K
function minSumSubarrayK(arr, k) {
    let windowSum = 0;
    let minSum = Infinity;
    
    for (let i = 0; i < k; i++) {
        windowSum += arr[i];
    }
    minSum = windowSum;
    
    for (let i = k; i < arr.length; i++) {
        windowSum = windowSum - arr[i - k] + arr[i];
        minSum = Math.min(minSum, windowSum);
    }
    
    return minSum;
}

// Program 3: First Negative Number in Every Window of Size K
function firstNegativeInWindow(arr, k) {
    const result = [];
    const negatives = [];
    
    for (let i = 0; i < k; i++) {
        if (arr[i] < 0) negatives.push(i);
    }
    
    result.push(negatives.length > 0 ? arr[negatives[0]] : 0);
    
    for (let i = k; i < arr.length; i++) {
        // Remove elements out of window
        while (negatives.length > 0 && negatives[0] <= i - k) {
            negatives.shift();
        }
        
        // Add current element if negative
        if (arr[i] < 0) {
            negatives.push(i);
        }
        
        result.push(negatives.length > 0 ? arr[negatives[0]] : 0);
    }
    
    return result;
}

// Program 4: Count Anagrams in String
function countAnagrams(text, pattern) {
    const patternFreq = new Map();
    for (let char of pattern) {
        patternFreq.set(char, (patternFreq.get(char) || 0) + 1);
    }
    
    const windowFreq = new Map();
    let count = 0;
    let left = 0;
    
    for (let right = 0; right < text.length; right++) {
        const char = text[right];
        windowFreq.set(char, (windowFreq.get(char) || 0) + 1);
        
        if (right - left + 1 === pattern.length) {
            if (areMapsEqual(windowFreq, patternFreq)) {
                count++;
            }
            
            const leftChar = text[left];
            windowFreq.set(leftChar, windowFreq.get(leftChar) - 1);
            if (windowFreq.get(leftChar) === 0) {
                windowFreq.delete(leftChar);
            }
            left++;
        }
    }
    
    return count;
}

function areMapsEqual(map1, map2) {
    if (map1.size !== map2.size) return false;
    for (let [key, value] of map1) {
        if (map2.get(key) !== value) return false;
    }
    return true;
}

// Program 5: Maximum of All Subarrays of Size K
function maxOfAllSubarrays(arr, k) {
    const result = [];
    const deque = [];
    
    // Process first window
    for (let i = 0; i < k; i++) {
        while (deque.length > 0 && arr[deque[deque.length - 1]] <= arr[i]) {
            deque.pop();
        }
        deque.push(i);
    }
    result.push(arr[deque[0]]);
    
    // Process remaining elements
    for (let i = k; i < arr.length; i++) {
        // Remove elements outside window
        while (deque.length > 0 && deque[0] <= i - k) {
            deque.shift();
        }
        
        // Remove smaller elements
        while (deque.length > 0 && arr[deque[deque.length - 1]] <= arr[i]) {
            deque.pop();
        }
        
        deque.push(i);
        result.push(arr[deque[0]]);
    }
    
    return result;
}

// Program 6: Longest Substring with K Distinct Characters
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

// Program 7: Longest Substring Without Repeating Characters
function longestSubstringNoRepeat(s) {
    const map = new Map();
    let left = 0;
    let maxLen = 0;
    
    for (let right = 0; right < s.length; right++) {
        if (map.has(s[right])) {
            left = Math.max(left, map.get(s[right]) + 1);
        }
        map.set(s[right], right);
        maxLen = Math.max(maxLen, right - left + 1);
    }
    
    return maxLen;
}

// Program 8: Minimum Window Substring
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

// Program 9: Subarray Sum Equals K
function subarraySumK(nums, k) {
    const map = new Map();
    map.set(0, 1);
    let count = 0;
    let sum = 0;
    
    for (let num of nums) {
        sum += num;
        if (map.has(sum - k)) {
            count += map.get(sum - k);
        }
        map.set(sum, (map.get(sum) || 0) + 1);
    }
    
    return count;
}

// Program 10: Fruit Into Baskets
function totalFruit(fruits) {
    const map = new Map();
    let left = 0;
    let maxLen = 0;
    
    for (let right = 0; right < fruits.length; right++) {
        map.set(fruits[right], (map.get(fruits[right]) || 0) + 1);
        
        while (map.size > 2) {
            map.set(fruits[left], map.get(fruits[left]) - 1);
            if (map.get(fruits[left]) === 0) {
                map.delete(fruits[left]);
            }
            left++;
        }
        
        maxLen = Math.max(maxLen, right - left + 1);
    }
    
    return maxLen;
}

// Program 11: Longest Repeating Character Replacement
function characterReplacement(s, k) {
    const map = new Map();
    let left = 0;
    let maxCount = 0;
    let maxLen = 0;
    
    for (let right = 0; right < s.length; right++) {
        map.set(s[right], (map.get(s[right]) || 0) + 1);
        maxCount = Math.max(maxCount, map.get(s[right]));
        
        if (right - left + 1 - maxCount > k) {
            map.set(s[left], map.get(s[left]) - 1);
            left++;
        }
        
        maxLen = Math.max(maxLen, right - left + 1);
    }
    
    return maxLen;
}

// Program 12: Permutation in String
function checkInclusion(s1, s2) {
    if (s1.length > s2.length) return false;
    
    const s1Freq = new Map();
    for (let char of s1) {
        s1Freq.set(char, (s1Freq.get(char) || 0) + 1);
    }
    
    const windowFreq = new Map();
    let left = 0;
    
    for (let right = 0; right < s2.length; right++) {
        windowFreq.set(s2[right], (windowFreq.get(s2[right]) || 0) + 1);
        
        if (right - left + 1 === s1.length) {
            if (areMapsEqual(windowFreq, s1Freq)) {
                return true;
            }
            
            windowFreq.set(s2[left], windowFreq.get(s2[left]) - 1);
            if (windowFreq.get(s2[left]) === 0) {
                windowFreq.delete(s2[left]);
            }
            left++;
        }
    }
    
    return false;
}

// Test cases
console.log("Day 24 - Sliding Window:");
console.log("Max Sum K:", maxSumSubarrayK([1, 4, 2, 10, 23, 3, 1, 0, 20], 4));
console.log("First Negative:", firstNegativeInWindow([12, -1, -7, 8, -15, 30, 16, 28], 3));
console.log("Max of All Subarrays:", maxOfAllSubarrays([1, 3, -1, -3, 5, 3, 6, 7], 3));
console.log("Longest K Distinct:", longestSubstringKDistinct("araaci", 2));
console.log("Longest No Repeat:", longestSubstringNoRepeat("abcabcbb"));
console.log("Subarray Sum K:", subarraySumK([1, 1, 1], 2));
console.log("Total Fruit:", totalFruit([1, 2, 1]));
console.log("Character Replacement:", characterReplacement("ABAB", 2));
console.log("Check Inclusion:", checkInclusion("ab", "eidbaooo"));
