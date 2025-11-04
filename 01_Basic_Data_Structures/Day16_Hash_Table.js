// ==========================================
// DAY 16: HASH TABLE DSA PROGRAMS
// ==========================================

// Program 1: Hash Table Implementation
class HashTable {
    constructor(size = 10) {
        this.buckets = Array(size).fill().map(() => []);
        this.size = size;
    }
    
    hash(key) {
        let hash = 0;
        for (let i = 0; i < key.length; i++) {
            hash = (hash + key.charCodeAt(i) * (i + 1)) % this.size;
        }
        return hash;
    }
    
    set(key, value) {
        const index = this.hash(key);
        const bucket = this.buckets[index];
        const existing = bucket.find(item => item[0] === key);
        
        if (existing) {
            existing[1] = value;
        } else {
            bucket.push([key, value]);
        }
    }
    
    get(key) {
        const index = this.hash(key);
        const bucket = this.buckets[index];
        const item = bucket.find(item => item[0] === key);
        return item ? item[1] : null;
    }
    
    delete(key) {
        const index = this.hash(key);
        const bucket = this.buckets[index];
        const itemIndex = bucket.findIndex(item => item[0] === key);
        
        if (itemIndex !== -1) {
            bucket.splice(itemIndex, 1);
            return true;
        }
        return false;
    }
    
    has(key) {
        return this.get(key) !== null;
    }
    
    display() {
        const result = {};
        for (let bucket of this.buckets) {
            for (let [key, value] of bucket) {
                result[key] = value;
            }
        }
        return result;
    }
}

// Program 2: Two Sum using Hash Table
function twoSumHash(nums, target) {
    const map = new Map();
    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];
        if (map.has(complement)) {
            return [map.get(complement), i];
        }
        map.set(nums[i], i);
    }
    return null;
}

// Program 3: Group Anagrams
function groupAnagrams(strs) {
    const map = new Map();
    
    for (let str of strs) {
        const sorted = str.split('').sort().join('');
        if (!map.has(sorted)) {
            map.set(sorted, []);
        }
        map.get(sorted).push(str);
    }
    
    return Array.from(map.values());
}

// Program 4: First Non-Repeating Character
function firstNonRepeating(str) {
    const map = new Map();
    
    for (let char of str) {
        map.set(char, (map.get(char) || 0) + 1);
    }
    
    for (let char of str) {
        if (map.get(char) === 1) {
            return char;
        }
    }
    return null;
}

// Program 5: Subarray Sum Equals K
function subarraySum(nums, k) {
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

// Program 6: Longest Consecutive Sequence
function longestConsecutive(nums) {
    const numSet = new Set(nums);
    let maxLength = 0;
    
    for (let num of numSet) {
        if (!numSet.has(num - 1)) {
            let currentNum = num;
            let currentLength = 1;
            
            while (numSet.has(currentNum + 1)) {
                currentNum++;
                currentLength++;
            }
            
            maxLength = Math.max(maxLength, currentLength);
        }
    }
    
    return maxLength;
}

// Program 7: Contains Duplicate
function containsDuplicate(nums) {
    const set = new Set();
    for (let num of nums) {
        if (set.has(num)) return true;
        set.add(num);
    }
    return false;
}

// Program 8: Find All Duplicates
function findAllDuplicatesHash(nums) {
    const map = new Map();
    const duplicates = [];
    
    for (let num of nums) {
        map.set(num, (map.get(num) || 0) + 1);
    }
    
    for (let [num, count] of map) {
        if (count > 1) {
            duplicates.push(num);
        }
    }
    
    return duplicates;
}

// Program 9: Intersection of Two Arrays
function intersection(nums1, nums2) {
    const set1 = new Set(nums1);
    const result = [];
    
    for (let num of nums2) {
        if (set1.has(num)) {
            result.push(num);
            set1.delete(num);
        }
    }
    
    return result;
}

// Program 10: Union of Two Arrays
function union(nums1, nums2) {
    const set = new Set([...nums1, ...nums2]);
    return Array.from(set);
}

// Program 11: Frequency of Elements
function frequencyCount(arr) {
    const map = new Map();
    for (let element of arr) {
        map.set(element, (map.get(element) || 0) + 1);
    }
    return Object.fromEntries(map);
}

// Program 12: Most Frequent Element
function mostFrequent(arr) {
    const map = new Map();
    let maxCount = 0;
    let mostFreq = null;
    
    for (let element of arr) {
        const count = (map.get(element) || 0) + 1;
        map.set(element, count);
        
        if (count > maxCount) {
            maxCount = count;
            mostFreq = element;
        }
    }
    
    return mostFreq;
}

// Program 13: Check if Array Contains Duplicate in Range K
function containsNearbyDuplicate(nums, k) {
    const map = new Map();
    
    for (let i = 0; i < nums.length; i++) {
        if (map.has(nums[i]) && i - map.get(nums[i]) <= k) {
            return true;
        }
        map.set(nums[i], i);
    }
    
    return false;
}

// Program 14: Valid Anagram
function isValidAnagram(s, t) {
    if (s.length !== t.length) return false;
    
    const map = new Map();
    
    for (let char of s) {
        map.set(char, (map.get(char) || 0) + 1);
    }
    
    for (let char of t) {
        if (!map.has(char) || map.get(char) === 0) {
            return false;
        }
        map.set(char, map.get(char) - 1);
    }
    
    return true;
}

// Program 15: Longest Substring Without Repeating Characters
function lengthOfLongestSubstring(s) {
    const map = new Map();
    let maxLength = 0;
    let start = 0;
    
    for (let end = 0; end < s.length; end++) {
        if (map.has(s[end])) {
            start = Math.max(start, map.get(s[end]) + 1);
        }
        map.set(s[end], end);
        maxLength = Math.max(maxLength, end - start + 1);
    }
    
    return maxLength;
}

// Test cases
console.log("Day 16 - Hash Table Programs:");
const ht = new HashTable();
ht.set("name", "John");
ht.set("age", 30);
console.log("Hash Table:", ht.display());
console.log("Get name:", ht.get("name"));
console.log("Two Sum:", twoSumHash([2, 7, 11, 15], 9));
console.log("Group Anagrams:", groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]));
console.log("First Non-Repeating:", firstNonRepeating("abccba"));
console.log("Subarray Sum:", subarraySum([1, 1, 1], 2));
console.log("Longest Consecutive:", longestConsecutive([100, 4, 200, 1, 3, 2]));
console.log("Contains Duplicate:", containsDuplicate([1, 2, 3, 1]));
console.log("Intersection:", intersection([1, 2, 2, 1], [2, 2]));
console.log("Most Frequent:", mostFrequent([1, 2, 2, 3, 3, 3, 4]));
console.log("Valid Anagram:", isValidAnagram("anagram", "nagaram"));
console.log("Longest Substring:", lengthOfLongestSubstring("abcabcbb"));
