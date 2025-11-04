// ==========================================
// DAY 1 - PROGRAM 6: Reverse an Array
// ==========================================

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

// Test cases
console.log("=== Day 1 - Program 6: Reverse an Array ===");
const arr1 = [1, 2, 3, 4, 5];
console.log("Input:", [...arr1]);
console.log("Output:", reverseArray(arr1)); // [5, 4, 3, 2, 1]
const arr2 = [10, 20, 30];
console.log("Input:", [...arr2]);
console.log("Output:", reverseArray(arr2)); // [30, 20, 10]

