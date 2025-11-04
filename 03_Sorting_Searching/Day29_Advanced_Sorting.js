// ==========================================
// DAY 29: ADVANCED SORTING - PROJECT SET 1
// ==========================================

// Project 1: Sort Colors (Dutch National Flag)
function sortColors(nums) {
    let low = 0;
    let mid = 0;
    let high = nums.length - 1;
    
    while (mid <= high) {
        if (nums[mid] === 0) {
            [nums[low], nums[mid]] = [nums[mid], nums[low]];
            low++;
            mid++;
        } else if (nums[mid] === 1) {
            mid++;
        } else {
            [nums[mid], nums[high]] = [nums[high], nums[mid]];
            high--;
        }
    }
    
    return nums;
}

// Project 2: Merge Sorted Arrays
function mergeSortedArrays(nums1, m, nums2, n) {
    let i = m - 1;
    let j = n - 1;
    let k = m + n - 1;
    
    while (i >= 0 && j >= 0) {
        if (nums1[i] > nums2[j]) {
            nums1[k--] = nums1[i--];
        } else {
            nums1[k--] = nums2[j--];
        }
    }
    
    while (j >= 0) {
        nums1[k--] = nums2[j--];
    }
    
    return nums1;
}

// Project 3: Count Inversions
function countInversions(arr) {
    let count = 0;
    
    function mergeSort(arr) {
        if (arr.length <= 1) return arr;
        
        const mid = Math.floor(arr.length / 2);
        const left = mergeSort(arr.slice(0, mid));
        const right = mergeSort(arr.slice(mid));
        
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
                count += left.length - i;
            }
        }
        
        return result.concat(left.slice(i)).concat(right.slice(j));
    }
    
    mergeSort([...arr]);
    return count;
}

// Project 4: Kth Largest Element (Quick Select)
function findKthLargest(nums, k) {
    function quickSelect(left, right, kSmallest) {
        if (left === right) return nums[left];
        
        const pivotIndex = partition(left, right);
        
        if (kSmallest === pivotIndex) {
            return nums[pivotIndex];
        } else if (kSmallest < pivotIndex) {
            return quickSelect(left, pivotIndex - 1, kSmallest);
        } else {
            return quickSelect(pivotIndex + 1, right, kSmallest);
        }
    }
    
    function partition(left, right) {
        const pivot = nums[right];
        let i = left;
        
        for (let j = left; j < right; j++) {
            if (nums[j] < pivot) {
                [nums[i], nums[j]] = [nums[j], nums[i]];
                i++;
            }
        }
        
        [nums[i], nums[right]] = [nums[right], nums[i]];
        return i;
    }
    
    return quickSelect(0, nums.length - 1, nums.length - k);
}

// Project 5: Top K Frequent Elements
function topKFrequent(nums, k) {
    const frequency = new Map();
    for (let num of nums) {
        frequency.set(num, (frequency.get(num) || 0) + 1);
    }
    
    const buckets = Array(nums.length + 1).fill().map(() => []);
    
    for (let [num, freq] of frequency) {
        buckets[freq].push(num);
    }
    
    const result = [];
    for (let i = buckets.length - 1; i >= 0 && result.length < k; i--) {
        if (buckets[i].length > 0) {
            result.push(...buckets[i]);
        }
    }
    
    return result.slice(0, k);
}

// Test cases
console.log("Day 29 - Advanced Sorting:");
console.log("Sort Colors:", sortColors([2, 0, 2, 1, 1, 0]));
console.log("Merge Arrays:", mergeSortedArrays([1, 2, 3, 0, 0, 0], 3, [2, 5, 6], 3));
console.log("Count Inversions:", countInversions([8, 4, 2, 1]));
console.log("Kth Largest:", findKthLargest([3, 2, 1, 5, 6, 4], 2));
console.log("Top K Frequent:", topKFrequent([1, 1, 1, 2, 2, 3], 2));
