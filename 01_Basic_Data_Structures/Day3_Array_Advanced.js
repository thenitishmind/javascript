// ==========================================
// DAY 3: ADVANCED ARRAY DSA PROGRAMS
// ==========================================

// Program 1: Rotate Array by K Positions
function rotateArray(arr, k) {
    k = k % arr.length;
    reverse(arr, 0, arr.length - 1);
    reverse(arr, 0, k - 1);
    reverse(arr, k, arr.length - 1);
    return arr;
}

function reverse(arr, start, end) {
    while (start < end) {
        [arr[start], arr[end]] = [arr[end], arr[start]];
        start++;
        end--;
    }
}

// Program 2: Merge Two Sorted Arrays
function mergeSortedArrays(arr1, arr2) {
    const merged = [];
    let i = 0, j = 0;
    while (i < arr1.length && j < arr2.length) {
        if (arr1[i] <= arr2[j]) {
            merged.push(arr1[i++]);
        } else {
            merged.push(arr2[j++]);
        }
    }
    while (i < arr1.length) merged.push(arr1[i++]);
    while (j < arr2.length) merged.push(arr2[j++]);
    return merged;
}

// Program 3: Find Missing Number in Array (1 to n)
function findMissingNumber(arr, n) {
    const expectedSum = (n * (n + 1)) / 2;
    const actualSum = arr.reduce((sum, num) => sum + num, 0);
    return expectedSum - actualSum;
}

// Program 4: Find All Duplicates in Array
function findAllDuplicates(arr) {
    const seen = new Set();
    const duplicates = new Set();
    for (let num of arr) {
        if (seen.has(num)) {
            duplicates.add(num);
        } else {
            seen.add(num);
        }
    }
    return Array.from(duplicates);
}

// Program 5: Move Zeros to End
function moveZerosToEnd(arr) {
    let writeIndex = 0;
    for (let readIndex = 0; readIndex < arr.length; readIndex++) {
        if (arr[readIndex] !== 0) {
            arr[writeIndex++] = arr[readIndex];
        }
    }
    while (writeIndex < arr.length) {
        arr[writeIndex++] = 0;
    }
    return arr;
}

// Program 6: Find Two Sum (Indices)
function twoSum(arr, target) {
    const map = new Map();
    for (let i = 0; i < arr.length; i++) {
        const complement = target - arr[i];
        if (map.has(complement)) {
            return [map.get(complement), i];
        }
        map.set(arr[i], i);
    }
    return null;
}

// Program 7: Find Maximum Subarray Sum (Kadane's Algorithm)
function maxSubarraySum(arr) {
    let maxSum = arr[0];
    let currentSum = arr[0];
    for (let i = 1; i < arr.length; i++) {
        currentSum = Math.max(arr[i], currentSum + arr[i]);
        maxSum = Math.max(maxSum, currentSum);
    }
    return maxSum;
}

// Program 8: Find All Pairs with Given Sum
function findAllPairs(arr, target) {
    const pairs = [];
    const seen = new Set();
    for (let num of arr) {
        const complement = target - num;
        if (seen.has(complement)) {
            pairs.push([complement, num]);
        }
        seen.add(num);
    }
    return pairs;
}

// Program 9: Find Peak Element
function findPeakElement(arr) {
    for (let i = 0; i < arr.length; i++) {
        if ((i === 0 || arr[i] >= arr[i-1]) && 
            (i === arr.length - 1 || arr[i] >= arr[i+1])) {
            return i;
        }
    }
    return -1;
}

// Program 10: Array Product Except Self
function productExceptSelf(arr) {
    const result = new Array(arr.length).fill(1);
    let leftProduct = 1;
    for (let i = 0; i < arr.length; i++) {
        result[i] = leftProduct;
        leftProduct *= arr[i];
    }
    let rightProduct = 1;
    for (let i = arr.length - 1; i >= 0; i--) {
        result[i] *= rightProduct;
        rightProduct *= arr[i];
    }
    return result;
}

// Test cases
console.log("Day 3 - Advanced Array Programs:");
console.log("Rotated:", rotateArray([1, 2, 3, 4, 5], 2));
console.log("Merged:", mergeSortedArrays([1, 3, 5], [2, 4, 6]));
console.log("Missing Number:", findMissingNumber([1, 2, 4, 5], 5));
console.log("Duplicates:", findAllDuplicates([1, 2, 2, 3, 4, 4, 5]));
console.log("Zeros Moved:", moveZerosToEnd([0, 1, 0, 3, 12]));
console.log("Two Sum:", twoSum([2, 7, 11, 15], 9));
console.log("Max Subarray:", maxSubarraySum([-2, 1, -3, 4, -1, 2, 1, -5, 4]));
console.log("All Pairs:", findAllPairs([1, 2, 3, 4, 5], 6));
console.log("Peak Element:", findPeakElement([1, 3, 2, 4, 5]));
console.log("Product Except Self:", productExceptSelf([1, 2, 3, 4]));
