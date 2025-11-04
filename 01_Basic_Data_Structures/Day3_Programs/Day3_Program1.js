// ==========================================
// DAY 3 - PROGRAM 1: Rotate Array by K Positions
// ==========================================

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

// Test cases
console.log("=== Day 3 - Program 1: Rotate Array by K Positions ===");
const arr1 = [1, 2, 3, 4, 5];
console.log("Input:", [...arr1], "k = 2");
console.log("Output:", rotateArray(arr1, 2)); // [4, 5, 1, 2, 3]
const arr2 = [1, 2, 3, 4, 5, 6, 7];
console.log("Input:", [...arr2], "k = 3");
console.log("Output:", rotateArray(arr2, 3)); // [5, 6, 7, 1, 2, 3, 4]

