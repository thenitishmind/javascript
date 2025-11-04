// ==========================================
// DAY 15: RECURSION DSA PROGRAMS
// ==========================================

// Program 1: Factorial
function factorial(n) {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}

// Program 2: Power Function
function power(base, exponent) {
    if (exponent === 0) return 1;
    if (exponent === 1) return base;
    if (exponent < 0) return 1 / power(base, -exponent);
    
    if (exponent % 2 === 0) {
        const half = power(base, exponent / 2);
        return half * half;
    } else {
        return base * power(base, exponent - 1);
    }
}

// Program 3: Sum of Digits
function sumOfDigits(n) {
    if (n === 0) return 0;
    return (n % 10) + sumOfDigits(Math.floor(n / 10));
}

// Program 4: Count Digits
function countDigits(n) {
    if (n === 0) return 1;
    if (n < 10) return 1;
    return 1 + countDigits(Math.floor(n / 10));
}

// Program 5: Reverse Number
function reverseNumber(n, rev = 0) {
    if (n === 0) return rev;
    return reverseNumber(Math.floor(n / 10), rev * 10 + (n % 10));
}

// Program 6: Check Palindrome
function isPalindromeNum(n) {
    return n === reverseNumber(n);
}

// Program 7: GCD (Euclidean Algorithm)
function gcd(a, b) {
    if (b === 0) return a;
    return gcd(b, a % b);
}

// Program 8: Tower of Hanoi
function towerOfHanoi(n, from, to, aux) {
    if (n === 1) {
        console.log(`Move disk 1 from ${from} to ${to}`);
        return;
    }
    towerOfHanoi(n - 1, from, aux, to);
    console.log(`Move disk ${n} from ${from} to ${to}`);
    towerOfHanoi(n - 1, aux, to, from);
}

// Program 9: Generate All Subsets
function generateSubsets(arr) {
    const result = [];
    
    function backtrack(start, current) {
        result.push([...current]);
        
        for (let i = start; i < arr.length; i++) {
            current.push(arr[i]);
            backtrack(i + 1, current);
            current.pop();
        }
    }
    
    backtrack(0, []);
    return result;
}

// Program 10: Generate All Permutations
function generatePermutations(arr) {
    const result = [];
    
    function backtrack(current) {
        if (current.length === arr.length) {
            result.push([...current]);
            return;
        }
        
        for (let num of arr) {
            if (!current.includes(num)) {
                current.push(num);
                backtrack(current);
                current.pop();
            }
        }
    }
    
    backtrack([]);
    return result;
}

// Program 11: Generate All Combinations
function generateCombinations(arr, k) {
    const result = [];
    
    function backtrack(start, current) {
        if (current.length === k) {
            result.push([...current]);
            return;
        }
        
        for (let i = start; i < arr.length; i++) {
            current.push(arr[i]);
            backtrack(i + 1, current);
            current.pop();
        }
    }
    
    backtrack(0, []);
    return result;
}

// Program 12: N-Queens Problem
function solveNQueens(n) {
    const result = [];
    const board = Array(n).fill().map(() => Array(n).fill('.'));
    
    function isValid(row, col) {
        for (let i = 0; i < row; i++) {
            if (board[i][col] === 'Q') return false;
            if (col - (row - i) >= 0 && board[i][col - (row - i)] === 'Q') return false;
            if (col + (row - i) < n && board[i][col + (row - i)] === 'Q') return false;
        }
        return true;
    }
    
    function backtrack(row) {
        if (row === n) {
            result.push(board.map(r => r.join('')));
            return;
        }
        
        for (let col = 0; col < n; col++) {
            if (isValid(row, col)) {
                board[row][col] = 'Q';
                backtrack(row + 1);
                board[row][col] = '.';
            }
        }
    }
    
    backtrack(0);
    return result;
}

// Program 13: Sudoku Solver
function solveSudoku(board) {
    function isValid(row, col, num) {
        for (let i = 0; i < 9; i++) {
            if (board[row][i] === num || board[i][col] === num) return false;
            const boxRow = 3 * Math.floor(row / 3) + Math.floor(i / 3);
            const boxCol = 3 * Math.floor(col / 3) + (i % 3);
            if (board[boxRow][boxCol] === num) return false;
        }
        return true;
    }
    
    function solve() {
        for (let row = 0; row < 9; row++) {
            for (let col = 0; col < 9; col++) {
                if (board[row][col] === '.') {
                    for (let num = '1'; num <= '9'; num++) {
                        if (isValid(row, col, num)) {
                            board[row][col] = num;
                            if (solve()) return true;
                            board[row][col] = '.';
                        }
                    }
                    return false;
                }
            }
        }
        return true;
    }
    
    solve();
    return board;
}

// Program 14: Binary Search (Recursive)
function binarySearchRecursive(arr, target, left = 0, right = arr.length - 1) {
    if (left > right) return -1;
    
    const mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) return mid;
    if (arr[mid] > target) return binarySearchRecursive(arr, target, left, mid - 1);
    return binarySearchRecursive(arr, target, mid + 1, right);
}

// Program 15: Merge Sort (Recursive)
function mergeSortRecursive(arr) {
    if (arr.length <= 1) return arr;
    
    const mid = Math.floor(arr.length / 2);
    const left = mergeSortRecursive(arr.slice(0, mid));
    const right = mergeSortRecursive(arr.slice(mid));
    
    return merge(left, right);
}

function merge(left, right) {
    const result = [];
    let i = 0, j = 0;
    
    while (i < left.length && j < right.length) {
        if (left[i] <= right[j]) {
            result.push(left[i++]);
        } else {
            result.push(right[j++]);
        }
    }
    
    return result.concat(left.slice(i)).concat(right.slice(j));
}

// Program 16: Quick Sort (Recursive)
function quickSortRecursive(arr, low = 0, high = arr.length - 1) {
    if (low < high) {
        const pivotIndex = partition(arr, low, high);
        quickSortRecursive(arr, low, pivotIndex - 1);
        quickSortRecursive(arr, pivotIndex + 1, high);
    }
    return arr;
}

function partition(arr, low, high) {
    const pivot = arr[high];
    let i = low - 1;
    
    for (let j = low; j < high; j++) {
        if (arr[j] < pivot) {
            i++;
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
    }
    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    return i + 1;
}

// Program 17: Fibonacci (Recursive)
function fibonacciRecursive(n) {
    if (n <= 1) return n;
    return fibonacciRecursive(n - 1) + fibonacciRecursive(n - 2);
}

// Program 18: Reverse String (Recursive)
function reverseStringRecursive(str) {
    if (str.length <= 1) return str;
    return str[str.length - 1] + reverseStringRecursive(str.slice(0, -1));
}

// Program 19: Check Palindrome String (Recursive)
function isPalindromeRecursive(str) {
    if (str.length <= 1) return true;
    if (str[0] !== str[str.length - 1]) return false;
    return isPalindromeRecursive(str.slice(1, -1));
}

// Program 20: Count Occurrences (Recursive)
function countOccurrences(arr, target, index = 0) {
    if (index >= arr.length) return 0;
    return (arr[index] === target ? 1 : 0) + countOccurrences(arr, target, index + 1);
}

// Test cases
console.log("Day 15 - Recursion Programs:");
console.log("Factorial(5):", factorial(5));
console.log("Power(2, 8):", power(2, 8));
console.log("Sum of Digits(123):", sumOfDigits(123));
console.log("GCD(48, 18):", gcd(48, 18));
console.log("Subsets:", generateSubsets([1, 2, 3]));
console.log("Permutations:", generatePermutations([1, 2, 3]));
console.log("Combinations:", generateCombinations([1, 2, 3, 4], 2));
console.log("N-Queens(4):", solveNQueens(4).length, "solutions");
console.log("Binary Search:", binarySearchRecursive([1, 3, 5, 7, 9], 7));
console.log("Merge Sort:", mergeSortRecursive([3, 1, 4, 1, 5, 9, 2, 6]));
console.log("Reverse String:", reverseStringRecursive("hello"));
console.log("Is Palindrome:", isPalindromeRecursive("racecar"));
console.log("Count Occurrences:", countOccurrences([1, 2, 2, 3, 2, 4], 2));
