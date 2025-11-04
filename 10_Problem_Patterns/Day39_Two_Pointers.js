// ==========================================
// DAY 39: TWO POINTERS PATTERN
// ==========================================

// Project 1: Valid Palindrome
function isPalindrome(s) {
    const cleaned = s.toLowerCase().replace(/[^a-z0-9]/g, '');
    let left = 0, right = cleaned.length - 1;
    
    while (left < right) {
        if (cleaned[left] !== cleaned[right]) return false;
        left++;
        right--;
    }
    return true;
}

// Project 2: Remove Duplicates from Sorted Array
function removeDuplicates(nums) {
    if (nums.length === 0) return 0;
    
    let writeIndex = 1;
    for (let readIndex = 1; readIndex < nums.length; readIndex++) {
        if (nums[readIndex] !== nums[readIndex - 1]) {
            nums[writeIndex++] = nums[readIndex];
        }
    }
    return writeIndex;
}

// Project 3: Move Zeroes
function moveZeroes(nums) {
    let writeIndex = 0;
    for (let readIndex = 0; readIndex < nums.length; readIndex++) {
        if (nums[readIndex] !== 0) {
            nums[writeIndex++] = nums[readIndex];
        }
    }
    while (writeIndex < nums.length) {
        nums[writeIndex++] = 0;
    }
    return nums;
}

// Project 4: Squares of Sorted Array
function sortedSquares(nums) {
    const result = [];
    let left = 0;
    let right = nums.length - 1;
    let index = nums.length - 1;
    
    while (left <= right) {
        const leftSquare = nums[left] * nums[left];
        const rightSquare = nums[right] * nums[right];
        
        if (leftSquare > rightSquare) {
            result[index--] = leftSquare;
            left++;
        } else {
            result[index--] = rightSquare;
            right--;
        }
    }
    
    return result;
}

// Project 5: Boats to Save People
function numRescueBoats(people, limit) {
    people.sort((a, b) => a - b);
    let boats = 0;
    let left = 0;
    let right = people.length - 1;
    
    while (left <= right) {
        if (people[left] + people[right] <= limit) {
            left++;
        }
        right--;
        boats++;
    }
    
    return boats;
}

console.log("Day 39 - Two Pointers Pattern");
