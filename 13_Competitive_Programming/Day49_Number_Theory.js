// ==========================================
// DAY 49: NUMBER THEORY
// ==========================================

// Project 1: Prime Factorization
function primeFactors(n) {
    const factors = [];
    
    while (n % 2 === 0) {
        factors.push(2);
        n /= 2;
    }
    
    for (let i = 3; i * i <= n; i += 2) {
        while (n % i === 0) {
            factors.push(i);
            n /= i;
        }
    }
    
    if (n > 2) {
        factors.push(n);
    }
    
    return factors;
}

// Project 2: Euler's Totient Function
function eulerTotient(n) {
    let result = n;
    
    for (let p = 2; p * p <= n; p++) {
        if (n % p === 0) {
            while (n % p === 0) {
                n /= p;
            }
            result -= result / p;
        }
    }
    
    if (n > 1) {
        result -= result / n;
    }
    
    return result;
}

// Project 3: Modular Exponentiation
function modPow(base, exponent, mod) {
    let result = 1;
    base = base % mod;
    
    while (exponent > 0) {
        if (exponent % 2 === 1) {
            result = (result * base) % mod;
        }
        exponent = Math.floor(exponent / 2);
        base = (base * base) % mod;
    }
    
    return result;
}

// Project 4: Chinese Remainder Theorem
function chineseRemainder(remainders, mods) {
    let M = mods.reduce((a, b) => a * b, 1);
    let result = 0;
    
    for (let i = 0; i < mods.length; i++) {
        const Mi = M / mods[i];
        const MiInv = modInverse(Mi, mods[i]);
        result += remainders[i] * Mi * MiInv;
    }
    
    return result % M;
}

function modInverse(a, m) {
    const gcdResult = extendedGCD(a, m);
    if (gcdResult.gcd !== 1) return null;
    return ((gcdResult.x % m) + m) % m;
}

function extendedGCD(a, b) {
    if (a === 0) return { gcd: b, x: 0, y: 1 };
    const result = extendedGCD(b % a, a);
    return {
        gcd: result.gcd,
        x: result.y - Math.floor(b / a) * result.x,
        y: result.x
    };
}

console.log("Day 49 - Number Theory");
