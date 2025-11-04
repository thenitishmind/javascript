// ==========================================
// DAY 5: SEARCHING ALGORITHMS
// ==========================================

// Program 1: Linear Search
function linearSearch(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) {
            return i;
        }
    }
    return -1;
}

// Program 2: Binary Search (Iterative)
function binarySearchIterative(arr, target) {
    let left = 0;
    let right = arr.length - 1;
    
    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        if (arr[mid] === target) {
            return mid;
        } else if (arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    return -1;
}

// Program 3: Binary Search (Recursive)
function binarySearchRecursive(arr, target, left = 0, right = arr.length - 1) {
    if (left > right) return -1;
    
    const mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) {
        return mid;
    } else if (arr[mid] < target) {
        return binarySearchRecursive(arr, target, mid + 1, right);
    } else {
        return binarySearchRecursive(arr, target, left, mid - 1);
    }
}

// Program 4: Find First Occurrence
function findFirstOccurrence(arr, target) {
    let left = 0;
    let right = arr.length - 1;
    let result = -1;
    
    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        if (arr[mid] === target) {
            result = mid;
            right = mid - 1;
        } else if (arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    return result;
}

// Program 5: Find Last Occurrence
function findLastOccurrence(arr, target) {
    let left = 0;
    let right = arr.length - 1;
    let result = -1;
    
    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        if (arr[mid] === target) {
            result = mid;
            left = mid + 1;
        } else if (arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    return result;
}

// Program 6: Count Occurrences
function countOccurrences(arr, target) {
    const first = findFirstOccurrence(arr, target);
    if (first === -1) return 0;
    const last = findLastOccurrence(arr, target);
    return last - first + 1;
}

// Program 7: Find Peak Element (Binary Search)
function findPeakElementBS(arr) {
    let left = 0;
    let right = arr.length - 1;
    
    while (left < right) {
        const mid = Math.floor((left + right) / 2);
        if (arr[mid] > arr[mid + 1]) {
            right = mid;
        } else {
            left = mid + 1;
        }
    }
    return left;
}

// Program 8: Search in Rotated Sorted Array
function searchRotatedArray(arr, target) {
    let left = 0;
    let right = arr.length - 1;
    
    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        if (arr[mid] === target) return mid;
        
        // Left half is sorted
        if (arr[left] <= arr[mid]) {
            if (target >= arr[left] && target < arr[mid]) {
                right = mid - 1;
            } else {
                left = mid + 1;
            }
        } else {
            // Right half is sorted
            if (target > arr[mid] && target <= arr[right]) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
    }
    return -1;
}

// Program 9: Exponential Search
function exponentialSearch(arr, target) {
    if (arr[0] === target) return 0;
    
    let i = 1;
    while (i < arr.length && arr[i] <= target) {
        i *= 2;
    }
    
    return binarySearchRecursive(arr, target, Math.floor(i / 2), Math.min(i, arr.length - 1));
}

// Program 10: Jump Search
function jumpSearch(arr, target) {
    const n = arr.length;
    const step = Math.floor(Math.sqrt(n));
    let prev = 0;
    
    while (arr[Math.min(step, n) - 1] < target) {
        prev = step;
        step += Math.floor(Math.sqrt(n));
        if (prev >= n) return -1;
    }
    
    while (arr[prev] < target) {
        prev++;
        if (prev === Math.min(step, n)) return -1;
    }
    
    if (arr[prev] === target) return prev;
    return -1;
}

// Test cases
console.log("Day 5 - Searching Algorithms:");
const sortedArr = [1, 3, 5, 7, 9, 11, 13, 15];
const rotatedArr = [4, 5, 6, 7, 0, 1, 2];
const duplicateArr = [1, 2, 2, 2, 3, 4, 4, 5];

console.log("Linear Search:", linearSearch([1, 2, 3, 4, 5], 3));
console.log("Binary Search (Iterative):", binarySearchIterative(sortedArr, 7));
console.log("Binary Search (Recursive):", binarySearchRecursive(sortedArr, 7));
console.log("First Occurrence:", findFirstOccurrence(duplicateArr, 2));
console.log("Last Occurrence:", findLastOccurrence(duplicateArr, 2));
console.log("Count Occurrences:", countOccurrences(duplicateArr, 2));
console.log("Peak Element:", findPeakElementBS([1, 3, 5, 4, 2]));
console.log("Search Rotated:", searchRotatedArray(rotatedArr, 0));
console.log("Exponential Search:", exponentialSearch(sortedArr, 7));
console.log("Jump Search:", jumpSearch(sortedArr, 7));
