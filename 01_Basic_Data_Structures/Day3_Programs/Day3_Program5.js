// ==========================================
// DAY 3 - PROGRAM 5: Move Zeros to End
// ==========================================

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

// Test cases
console.log("=== Day 3 - Program 5: Move Zeros to End ===");
const arr1 = [0, 1, 0, 3, 12];
console.log("Input:", [...arr1]);
console.log("Output:", moveZerosToEnd(arr1)); // [1, 3, 12, 0, 0]
const arr2 = [0, 0, 1, 2, 3];
console.log("Input:", [...arr2]);
console.log("Output:", moveZerosToEnd(arr2)); // [1, 2, 3, 0, 0]

