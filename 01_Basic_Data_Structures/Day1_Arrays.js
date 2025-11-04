// ==========================================
// DAY 1: ARRAY DSA PROGRAMS
// ==========================================

// Program 1: Find Maximum Element in Array
function findMax(arr) {
    if (arr.length === 0) return null;
    let max = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}

// Program 2: Find Minimum Element in Array
function findMin(arr) {
    if (arr.length === 0) return null;
    let min = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] < min) {
            min = arr[i];
        }
    }
    return min;
}

// Program 3: Find Sum of All Elements
function arraySum(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }
    return sum;
}

// Program 4: Find Average of Array Elements
function arrayAverage(arr) {
    if (arr.length === 0) return 0;
    return arraySum(arr) / arr.length;
}

// Program 5: Search Element in Array (Linear Search)
function linearSearch(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) {
            return i;
        }
    }
    return -1;
}

// Program 6: Reverse an Array
function reverseArray(arr) {
    let start = 0;
    let end = arr.length - 1;
    while (start < end) {
        [arr[start], arr[end]] = [arr[end], arr[start]];
        start++;
        end--;
    }
    return arr;
}

// Program 7: Count Even and Odd Numbers
function countEvenOdd(arr) {
    let even = 0;
    let odd = 0;
    for (let num of arr) {
        if (num % 2 === 0) {
            even++;
        } else {
            odd++;
        }
    }
    return { even, odd };
}

// Program 8: Find Second Largest Element
function secondLargest(arr) {
    if (arr.length < 2) return null;
    let first = -Infinity;
    let second = -Infinity;
    for (let num of arr) {
        if (num > first) {
            second = first;
            first = num;
        } else if (num > second && num !== first) {
            second = num;
        }
    }
    return second === -Infinity ? null : second;
}

// Program 9: Remove Duplicates from Array
function removeDuplicates(arr) {
    return [...new Set(arr)];
}

// Program 10: Find Frequency of Each Element
function elementFrequency(arr) {
    const frequency = {};
    for (let element of arr) {
        frequency[element] = (frequency[element] || 0) + 1;
    }
    return frequency;
}

// Test cases
console.log("Day 1 - Array Programs:");
console.log("Max:", findMax([1, 5, 3, 9, 2]));
console.log("Min:", findMin([1, 5, 3, 9, 2]));
console.log("Sum:", arraySum([1, 2, 3, 4, 5]));
console.log("Average:", arrayAverage([1, 2, 3, 4, 5]));
console.log("Search index:", linearSearch([1, 2, 3, 4, 5], 3));
console.log("Reversed:", reverseArray([1, 2, 3, 4, 5]));
console.log("Even/Odd:", countEvenOdd([1, 2, 3, 4, 5]));
console.log("Second Largest:", secondLargest([1, 5, 3, 9, 2]));
console.log("No Duplicates:", removeDuplicates([1, 2, 2, 3, 4, 4, 5]));
console.log("Frequency:", elementFrequency([1, 2, 2, 3, 3, 3, 4]));
