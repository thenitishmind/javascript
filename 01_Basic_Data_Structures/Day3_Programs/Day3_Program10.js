// ==========================================
// DAY 3 - PROGRAM 10: Array Product Except Self
// ==========================================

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
console.log("=== Day 3 - Program 10: Array Product Except Self ===");
console.log("Input: [1, 2, 3, 4]");
console.log("Output:", productExceptSelf([1, 2, 3, 4])); // [24, 12, 8, 6]
console.log("Input: [-1, 1, 0, -3, 3]");
console.log("Output:", productExceptSelf([-1, 1, 0, -3, 3])); // [0, 0, 9, 0, 0]

