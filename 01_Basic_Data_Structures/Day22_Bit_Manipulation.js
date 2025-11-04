// ==========================================
// DAY 22: BIT MANIPULATION
// ==========================================

// Program 1: Check if Number is Power of 2
function isPowerOfTwo(n) {
    return n > 0 && (n & (n - 1)) === 0;
}

// Program 2: Count Set Bits (Brian Kernighan's Algorithm)
function countSetBits(n) {
    let count = 0;
    while (n > 0) {
        n = n & (n - 1);
        count++;
    }
    return count;
}

// Program 3: Find Missing Number (XOR approach)
function findMissingNumber(arr, n) {
    let xor1 = 0;
    let xor2 = 0;
    
    for (let i = 0; i < arr.length; i++) {
        xor1 ^= arr[i];
        xor2 ^= (i + 1);
    }
    xor2 ^= n;
    
    return xor1 ^ xor2;
}

// Program 4: Find Single Number (All others appear twice)
function singleNumber(arr) {
    let result = 0;
    for (let num of arr) {
        result ^= num;
    }
    return result;
}

// Program 5: Find Two Single Numbers
function singleNumbers(arr) {
    let xor = 0;
    for (let num of arr) {
        xor ^= num;
    }
    
    // Find rightmost set bit
    const rightmostBit = xor & -xor;
    let num1 = 0, num2 = 0;
    
    for (let num of arr) {
        if (num & rightmostBit) {
            num1 ^= num;
        } else {
            num2 ^= num;
        }
    }
    
    return [num1, num2];
}

// Program 6: Reverse Bits
function reverseBits(n) {
    let result = 0;
    for (let i = 0; i < 32; i++) {
        result = (result << 1) | (n & 1);
        n >>>= 1;
    }
    return result >>> 0; // Convert to unsigned
}

// Program 7: Swap Two Numbers
function swapNumbers(a, b) {
    a = a ^ b;
    b = a ^ b;
    a = a ^ b;
    return [a, b];
}

// Program 8: Find Maximum XOR of Two Numbers
function findMaximumXOR(nums) {
    let max = 0;
    for (let i = 0; i < nums.length; i++) {
        for (let j = i + 1; j < nums.length; j++) {
            max = Math.max(max, nums[i] ^ nums[j]);
        }
    }
    return max;
}

// Program 9: Count Bits from 0 to N
function countBits(n) {
    const result = new Array(n + 1).fill(0);
    for (let i = 1; i <= n; i++) {
        result[i] = result[i >> 1] + (i & 1);
    }
    return result;
}

// Program 10: Add Two Numbers Without + Operator
function addWithoutPlus(a, b) {
    while (b !== 0) {
        const carry = a & b;
        a = a ^ b;
        b = carry << 1;
    }
    return a;
}

// Program 11: Subtract Without - Operator
function subtract(a, b) {
    while (b !== 0) {
        const borrow = (~a) & b;
        a = a ^ b;
        b = borrow << 1;
    }
    return a;
}

// Program 12: Multiply Without * Operator
function multiply(a, b) {
    let result = 0;
    while (b > 0) {
        if (b & 1) {
            result = addWithoutPlus(result, a);
        }
        a <<= 1;
        b >>= 1;
    }
    return result;
}

// Program 13: Divide Without / Operator
function divide(dividend, divisor) {
    if (divisor === 0) return Infinity;
    if (dividend === 0) return 0;
    
    const sign = (dividend < 0) ^ (divisor < 0) ? -1 : 1;
    dividend = Math.abs(dividend);
    divisor = Math.abs(divisor);
    
    let quotient = 0;
    while (dividend >= divisor) {
        dividend = subtract(dividend, divisor);
        quotient++;
    }
    
    return sign * quotient;
}

// Program 14: Check if Number is Even or Odd
function isEven(n) {
    return (n & 1) === 0;
}

function isOdd(n) {
    return (n & 1) === 1;
}

// Program 15: Get Bit at Position
function getBit(num, pos) {
    return (num >> pos) & 1;
}

// Program 16: Set Bit at Position
function setBit(num, pos) {
    return num | (1 << pos);
}

// Program 17: Clear Bit at Position
function clearBit(num, pos) {
    return num & ~(1 << pos);
}

// Program 18: Toggle Bit at Position
function toggleBit(num, pos) {
    return num ^ (1 << pos);
}

// Program 19: Flip Bits to Convert A to B
function flipBits(a, b) {
    return countSetBits(a ^ b);
}

// Program 20: Gray Code
function grayCode(n) {
    const result = [];
    for (let i = 0; i < (1 << n); i++) {
        result.push(i ^ (i >> 1));
    }
    return result;
}

// Test cases
console.log("Day 22 - Bit Manipulation:");
console.log("Is Power of 2:", isPowerOfTwo(16));
console.log("Count Set Bits:", countSetBits(13)); // 1101 = 3
console.log("Missing Number:", findMissingNumber([1, 2, 4, 5], 5));
console.log("Single Number:", singleNumber([4, 1, 2, 1, 2]));
console.log("Two Single Numbers:", singleNumbers([1, 2, 1, 3, 2, 5]));
console.log("Swap Numbers:", swapNumbers(5, 7));
console.log("Count Bits:", countBits(5));
console.log("Add Without Plus:", addWithoutPlus(15, 27));
console.log("Is Even:", isEven(10));
console.log("Get Bit:", getBit(13, 2)); // 1101, bit 2 = 1
console.log("Set Bit:", setBit(13, 1));
console.log("Clear Bit:", clearBit(13, 2));
console.log("Toggle Bit:", toggleBit(13, 1));
console.log("Flip Bits:", flipBits(10, 20));
console.log("Gray Code:", grayCode(3));
