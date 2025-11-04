// ==========================================
// DAY 1 - PROGRAM 7: Count Even and Odd Numbers
// ==========================================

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

// Test cases
console.log("=== Day 1 - Program 7: Count Even and Odd Numbers ===");
console.log("Input: [1, 2, 3, 4, 5]");
console.log("Output:", countEvenOdd([1, 2, 3, 4, 5])); // { even: 2, odd: 3 }
console.log("Input: [2, 4, 6, 8]");
console.log("Output:", countEvenOdd([2, 4, 6, 8])); // { even: 4, odd: 0 }
console.log("Input: [1, 3, 5, 7]");
console.log("Output:", countEvenOdd([1, 3, 5, 7])); // { even: 0, odd: 4 }

