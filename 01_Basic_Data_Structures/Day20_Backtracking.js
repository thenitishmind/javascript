// ==========================================
// DAY 20: BACKTRACKING ALGORITHMS
// ==========================================

// Program 1: Generate All Permutations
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

// Program 2: Generate All Combinations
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

// Program 3: Generate All Subsets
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

// Program 4: N-Queens Problem
function solveNQueens(n) {
    const result = [];
    const board = Array(n).fill().map(() => Array(n).fill('.'));
    
    function isValid(row, col) {
        // Check column
        for (let i = 0; i < row; i++) {
            if (board[i][col] === 'Q') return false;
        }
        
        // Check diagonal \
        for (let i = row - 1, j = col - 1; i >= 0 && j >= 0; i--, j--) {
            if (board[i][j] === 'Q') return false;
        }
        
        // Check diagonal /
        for (let i = row - 1, j = col + 1; i >= 0 && j < n; i--, j++) {
            if (board[i][j] === 'Q') return false;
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

// Program 5: Sudoku Solver
function solveSudoku(board) {
    function isValid(row, col, num) {
        // Check row
        for (let j = 0; j < 9; j++) {
            if (board[row][j] === num) return false;
        }
        
        // Check column
        for (let i = 0; i < 9; i++) {
            if (board[i][col] === num) return false;
        }
        
        // Check 3x3 box
        const boxRow = Math.floor(row / 3) * 3;
        const boxCol = Math.floor(col / 3) * 3;
        for (let i = boxRow; i < boxRow + 3; i++) {
            for (let j = boxCol; j < boxCol + 3; j++) {
                if (board[i][j] === num) return false;
            }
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

// Program 6: Word Search
function wordSearch(board, word) {
    const m = board.length;
    const n = board[0].length;
    const directions = [[-1, 0], [1, 0], [0, -1], [0, 1]];
    
    function backtrack(row, col, index) {
        if (index === word.length) return true;
        
        if (row < 0 || row >= m || col < 0 || col >= n) return false;
        if (board[row][col] !== word[index]) return false;
        
        const char = board[row][col];
        board[row][col] = '#'; // Mark as visited
        
        for (let [dx, dy] of directions) {
            if (backtrack(row + dx, col + dy, index + 1)) {
                return true;
            }
        }
        
        board[row][col] = char; // Restore
        return false;
    }
    
    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            if (backtrack(i, j, 0)) {
                return true;
            }
        }
    }
    
    return false;
}

// Program 7: Letter Combinations of Phone Number
function letterCombinations(digits) {
    if (digits.length === 0) return [];
    
    const phoneMap = {
        '2': 'abc',
        '3': 'def',
        '4': 'ghi',
        '5': 'jkl',
        '6': 'mno',
        '7': 'pqrs',
        '8': 'tuv',
        '9': 'wxyz'
    };
    
    const result = [];
    
    function backtrack(index, current) {
        if (index === digits.length) {
            result.push(current);
            return;
        }
        
        const letters = phoneMap[digits[index]];
        for (let letter of letters) {
            backtrack(index + 1, current + letter);
        }
    }
    
    backtrack(0, '');
    return result;
}

// Program 8: Combination Sum
function combinationSum(candidates, target) {
    const result = [];
    
    function backtrack(start, current, sum) {
        if (sum === target) {
            result.push([...current]);
            return;
        }
        
        if (sum > target) return;
        
        for (let i = start; i < candidates.length; i++) {
            current.push(candidates[i]);
            backtrack(i, current, sum + candidates[i]);
            current.pop();
        }
    }
    
    backtrack(0, [], 0);
    return result;
}

// Program 9: Combination Sum II (Unique)
function combinationSum2(candidates, target) {
    candidates.sort((a, b) => a - b);
    const result = [];
    
    function backtrack(start, current, sum) {
        if (sum === target) {
            result.push([...current]);
            return;
        }
        
        if (sum > target) return;
        
        for (let i = start; i < candidates.length; i++) {
            if (i > start && candidates[i] === candidates[i - 1]) continue;
            current.push(candidates[i]);
            backtrack(i + 1, current, sum + candidates[i]);
            current.pop();
        }
    }
    
    backtrack(0, [], 0);
    return result;
}

// Program 10: Palindrome Partitioning
function partitionPalindrome(s) {
    const result = [];
    
    function isPalindrome(str) {
        return str === str.split('').reverse().join('');
    }
    
    function backtrack(start, current) {
        if (start === s.length) {
            result.push([...current]);
            return;
        }
        
        for (let i = start; i < s.length; i++) {
            const substring = s.substring(start, i + 1);
            if (isPalindrome(substring)) {
                current.push(substring);
                backtrack(i + 1, current);
                current.pop();
            }
        }
    }
    
    backtrack(0, []);
    return result;
}

// Program 11: Restore IP Addresses
function restoreIpAddresses(s) {
    const result = [];
    
    function isValid(segment) {
        if (segment.length > 1 && segment[0] === '0') return false;
        const num = parseInt(segment);
        return num >= 0 && num <= 255;
    }
    
    function backtrack(start, current) {
        if (current.length === 4 && start === s.length) {
            result.push(current.join('.'));
            return;
        }
        
        if (current.length >= 4) return;
        
        for (let i = 1; i <= 3 && start + i <= s.length; i++) {
            const segment = s.substring(start, start + i);
            if (isValid(segment)) {
                current.push(segment);
                backtrack(start + i, current);
                current.pop();
            }
        }
    }
    
    backtrack(0, []);
    return result;
}

// Program 12: Generate Parentheses
function generateParentheses(n) {
    const result = [];
    
    function backtrack(current, open, close) {
        if (current.length === 2 * n) {
            result.push(current);
            return;
        }
        
        if (open < n) {
            backtrack(current + '(', open + 1, close);
        }
        
        if (close < open) {
            backtrack(current + ')', open, close + 1);
        }
    }
    
    backtrack('', 0, 0);
    return result;
}

// Test cases
console.log("Day 20 - Backtracking:");
console.log("Permutations:", generatePermutations([1, 2, 3]));
console.log("Combinations:", generateCombinations([1, 2, 3, 4], 2));
console.log("Subsets:", generateSubsets([1, 2, 3]));
console.log("N-Queens (4):", solveNQueens(4).length, "solutions");
console.log("Letter Combinations:", letterCombinations("23"));
console.log("Combination Sum:", combinationSum([2, 3, 6, 7], 7));
console.log("Combination Sum II:", combinationSum2([10, 1, 2, 7, 6, 1, 5], 8));
console.log("Palindrome Partition:", partitionPalindrome("aab"));
console.log("Restore IP:", restoreIpAddresses("25525511135"));
console.log("Generate Parentheses:", generateParentheses(3));
