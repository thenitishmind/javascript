// ==========================================
// DAY 23: MATHEMATICS DSA PROGRAMS
// ==========================================

// Program 1: Prime Number Check
function isPrime(n) {
    if (n < 2) return false;
    if (n === 2) return true;
    if (n % 2 === 0) return false;
    
    for (let i = 3; i * i <= n; i += 2) {
        if (n % i === 0) return false;
    }
    return true;
}

// Program 2: Sieve of Eratosthenes
function sieveOfEratosthenes(n) {
    const isPrime = new Array(n + 1).fill(true);
    isPrime[0] = isPrime[1] = false;
    
    for (let i = 2; i * i <= n; i++) {
        if (isPrime[i]) {
            for (let j = i * i; j <= n; j += i) {
                isPrime[j] = false;
            }
        }
    }
    
    const primes = [];
    for (let i = 2; i <= n; i++) {
        if (isPrime[i]) primes.push(i);
    }
    return primes;
}

// Program 3: GCD (Euclidean Algorithm)
function gcd(a, b) {
    while (b !== 0) {
        [a, b] = [b, a % b];
    }
    return a;
}

// Program 4: LCM
function lcm(a, b) {
    return (a * b) / gcd(a, b);
}

// Program 5: Extended Euclidean Algorithm
function extendedGCD(a, b) {
    if (a === 0) {
        return { gcd: b, x: 0, y: 1 };
    }
    
    const result = extendedGCD(b % a, a);
    return {
        gcd: result.gcd,
        x: result.y - Math.floor(b / a) * result.x,
        y: result.x
    };
}

// Program 6: Power Function (Fast Exponentiation)
function fastPower(base, exponent, mod = null) {
    let result = 1;
    base = mod ? base % mod : base;
    
    while (exponent > 0) {
        if (exponent & 1) {
            result = mod ? (result * base) % mod : result * base;
        }
        base = mod ? (base * base) % mod : base * base;
        exponent >>= 1;
    }
    
    return result;
}

// Program 7: Factorial
function factorial(n) {
    if (n <= 1) return 1;
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}

// Program 8: Factorial with Modulo (for large numbers)
function factorialMod(n, mod) {
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result = (result * i) % mod;
    }
    return result;
}

// Program 9: Combination (nCr)
function combination(n, r) {
    if (r > n) return 0;
    if (r === 0 || r === n) return 1;
    
    r = Math.min(r, n - r);
    let result = 1;
    
    for (let i = 0; i < r; i++) {
        result = result * (n - i) / (i + 1);
    }
    
    return Math.floor(result);
}

// Program 10: Permutation (nPr)
function permutation(n, r) {
    if (r > n) return 0;
    let result = 1;
    for (let i = 0; i < r; i++) {
        result *= (n - i);
    }
    return result;
}

// Program 11: Check if Number is Perfect Square
function isPerfectSquare(n) {
    if (n < 0) return false;
    const sqrt = Math.floor(Math.sqrt(n));
    return sqrt * sqrt === n;
}

// Program 12: Square Root (Babylonian Method)
function sqrt(n) {
    if (n < 0) return NaN;
    if (n === 0) return 0;
    
    let x = n;
    let y = 1;
    const epsilon = 0.000001;
    
    while (x - y > epsilon) {
        x = (x + y) / 2;
        y = n / x;
    }
    
    return x;
}

// Program 13: Fibonacci Number (Matrix Exponentiation)
function fibonacciMatrix(n) {
    if (n <= 1) return n;
    
    function multiply(A, B) {
        return [
            [A[0][0] * B[0][0] + A[0][1] * B[1][0], A[0][0] * B[0][1] + A[0][1] * B[1][1]],
            [A[1][0] * B[0][0] + A[1][1] * B[1][0], A[1][0] * B[0][1] + A[1][1] * B[1][1]]
        ];
    }
    
    function power(F, n) {
        if (n <= 1) return F;
        const half = power(F, Math.floor(n / 2));
        const result = multiply(half, half);
        return n % 2 === 1 ? multiply(result, F) : result;
    }
    
    const F = [[1, 1], [1, 0]];
    return power(F, n - 1)[0][0];
}

// Program 14: Count Trailing Zeros in Factorial
function trailingZeros(n) {
    let count = 0;
    for (let i = 5; i <= n; i *= 5) {
        count += Math.floor(n / i);
    }
    return count;
}

// Program 15: Check if Number is Palindrome
function isNumberPalindrome(n) {
    if (n < 0) return false;
    if (n < 10) return true;
    
    let reversed = 0;
    let original = n;
    
    while (n > 0) {
        reversed = reversed * 10 + (n % 10);
        n = Math.floor(n / 10);
    }
    
    return original === reversed;
}

// Program 16: Reverse Number
function reverseNumber(n) {
    let reversed = 0;
    while (n !== 0) {
        reversed = reversed * 10 + (n % 10);
        n = Math.floor(n / 10);
    }
    return reversed;
}

// Program 17: Sum of Digits
function sumOfDigits(n) {
    let sum = 0;
    while (n > 0) {
        sum += n % 10;
        n = Math.floor(n / 10);
    }
    return sum;
}

// Program 18: Count Digits
function countDigits(n) {
    if (n === 0) return 1;
    return Math.floor(Math.log10(Math.abs(n))) + 1;
}

// Program 19: Modular Inverse
function modInverse(a, m) {
    const result = extendedGCD(a, m);
    if (result.gcd !== 1) return null; // Inverse doesn't exist
    return ((result.x % m) + m) % m;
}

// Program 20: Chinese Remainder Theorem (Simplified)
function chineseRemainderTheorem(remainders, mods) {
    let M = mods.reduce((a, b) => a * b, 1);
    let result = 0;
    
    for (let i = 0; i < mods.length; i++) {
        const Mi = M / mods[i];
        const MiInv = modInverse(Mi, mods[i]);
        result += remainders[i] * Mi * MiInv;
    }
    
    return result % M;
}

// Test cases
console.log("Day 23 - Mathematics:");
console.log("Is Prime:", isPrime(17));
console.log("Sieve:", sieveOfEratosthenes(30));
console.log("GCD:", gcd(48, 18));
console.log("LCM:", lcm(12, 18));
console.log("Fast Power:", fastPower(2, 10));
console.log("Factorial:", factorial(5));
console.log("Combination:", combination(10, 3));
console.log("Permutation:", permutation(10, 3));
console.log("Is Perfect Square:", isPerfectSquare(16));
console.log("Sqrt:", sqrt(16));
console.log("Fibonacci Matrix:", fibonacciMatrix(10));
console.log("Trailing Zeros:", trailingZeros(25));
console.log("Is Number Palindrome:", isNumberPalindrome(121));
console.log("Reverse Number:", reverseNumber(12345));
console.log("Sum of Digits:", sumOfDigits(12345));
console.log("Mod Inverse:", modInverse(3, 11));
