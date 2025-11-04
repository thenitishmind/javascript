// ==========================================
// DAY 44: CYCLIC SORT PATTERN
// ==========================================

// Project 1: Find Missing Number
function findMissingNumber(nums) {
    let i = 0;
    const n = nums.length;
    
    while (i < n) {
        const j = nums[i];
        if (nums[i] < n && nums[i] !== nums[j]) {
            [nums[i], nums[j]] = [nums[j], nums[i]];
        } else {
            i++;
        }
    }
    
    for (let i = 0; i < n; i++) {
        if (nums[i] !== i) {
            return i;
        }
    }
    
    return n;
}

// Project 2: Find All Missing Numbers
function findAllMissingNumbers(nums) {
    let i = 0;
    
    while (i < nums.length) {
        const j = nums[i] - 1;
        if (nums[i] !== nums[j]) {
            [nums[i], nums[j]] = [nums[j], nums[i]];
        } else {
            i++;
        }
    }
    
    const missing = [];
    for (let i = 0; i < nums.length; i++) {
        if (nums[i] !== i + 1) {
            missing.push(i + 1);
        }
    }
    
    return missing;
}

// Project 3: Find Duplicate Number
function findDuplicate(nums) {
    let i = 0;
    
    while (i < nums.length) {
        if (nums[i] !== i + 1) {
            const j = nums[i] - 1;
            if (nums[i] !== nums[j]) {
                [nums[i], nums[j]] = [nums[j], nums[i]];
            } else {
                return nums[i];
            }
        } else {
            i++;
        }
    }
    
    return -1;
}

console.log("Day 44 - Cyclic Sort Pattern");
