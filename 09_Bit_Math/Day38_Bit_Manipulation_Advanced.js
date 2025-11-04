// ==========================================
// DAY 38: BIT MANIPULATION - ADVANCED
// ==========================================

// Project 1: Single Number III
function singleNumberIII(nums) {
    let xor = 0;
    for (let num of nums) {
        xor ^= num;
    }
    
    const rightmostBit = xor & -xor;
    let num1 = 0, num2 = 0;
    
    for (let num of nums) {
        if (num & rightmostBit) {
            num1 ^= num;
        } else {
            num2 ^= num;
        }
    }
    
    return [num1, num2];
}

// Project 2: Maximum XOR of Two Numbers
function findMaximumXOR(nums) {
    let max = 0;
    let mask = 0;
    
    for (let i = 31; i >= 0; i--) {
        mask = mask | (1 << i);
        const set = new Set();
        
        for (let num of nums) {
            set.add(num & mask);
        }
        
        const temp = max | (1 << i);
        for (let prefix of set) {
            if (set.has(prefix ^ temp)) {
                max = temp;
                break;
            }
        }
    }
    
    return max;
}

// Project 3: Count Total Set Bits
function countSetBitsInRange(n) {
    let count = 0;
    for (let i = 1; i <= n; i++) {
        let num = i;
        while (num > 0) {
            count += num & 1;
            num >>= 1;
        }
    }
    return count;
}

// Project 4: Power of Four
function isPowerOfFour(n) {
    return n > 0 && (n & (n - 1)) === 0 && (n & 0xAAAAAAAA) === 0;
}

// Project 5: Hamming Distance
function hammingDistance(x, y) {
    let xor = x ^ y;
    let distance = 0;
    
    while (xor > 0) {
        distance += xor & 1;
        xor >>= 1;
    }
    
    return distance;
}

console.log("Day 38 - Bit Manipulation Advanced");
