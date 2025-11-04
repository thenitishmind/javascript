// ==========================================
// DAY 50: COMBINATORICS
// ==========================================

// Project 1: Pascal's Triangle
function generatePascal(numRows) {
    const triangle = [];
    
    for (let i = 0; i < numRows; i++) {
        const row = [1];
        
        for (let j = 1; j < i; j++) {
            row.push(triangle[i - 1][j - 1] + triangle[i - 1][j]);
        }
        
        if (i > 0) row.push(1);
        triangle.push(row);
    }
    
    return triangle;
}

// Project 2: Catalan Numbers
function catalanNumber(n) {
    let C = 1;
    for (let i = 0; i < n; i++) {
        C = C * 2 * (2 * i + 1) / (i + 2);
    }
    return Math.floor(C);
}

// Project 3: Unique Paths (Combinatorics)
function uniquePathsCombinatorics(m, n) {
    const totalSteps = m + n - 2;
    const downSteps = m - 1;
    
    let result = 1;
    for (let i = 1; i <= downSteps; i++) {
        result = result * (totalSteps - downSteps + i) / i;
    }
    
    return Math.floor(result);
}

// Project 4: Permutation Coefficient
function permutationCoefficient(n, k) {
    let result = 1;
    for (let i = 0; i < k; i++) {
        result *= (n - i);
    }
    return result;
}

console.log("Day 50 - Combinatorics");
