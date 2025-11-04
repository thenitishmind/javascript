// ==========================================
// DAY 19: GREEDY ALGORITHMS
// ==========================================

// Program 1: Activity Selection Problem
function activitySelection(start, end) {
    const activities = start.map((s, i) => [s, end[i], i]);
    activities.sort((a, b) => a[1] - b[1]); // Sort by end time
    
    const selected = [activities[0][2]];
    let lastEnd = activities[0][1];
    
    for (let i = 1; i < activities.length; i++) {
        if (activities[i][0] >= lastEnd) {
            selected.push(activities[i][2]);
            lastEnd = activities[i][1];
        }
    }
    
    return selected;
}

// Program 2: Fractional Knapsack
function fractionalKnapsack(weights, values, capacity) {
    const items = weights.map((w, i) => ({
        weight: w,
        value: values[i],
        ratio: values[i] / w
    }));
    
    items.sort((a, b) => b.ratio - a.ratio);
    
    let totalValue = 0;
    let remainingCapacity = capacity;
    
    for (let item of items) {
        if (remainingCapacity >= item.weight) {
            totalValue += item.value;
            remainingCapacity -= item.weight;
        } else {
            totalValue += item.ratio * remainingCapacity;
            break;
        }
    }
    
    return totalValue;
}

// Program 3: Minimum Coins (Greedy)
function minCoinsGreedy(coins, amount) {
    coins.sort((a, b) => b - a);
    let count = 0;
    let remaining = amount;
    
    for (let coin of coins) {
        if (remaining >= coin) {
            const numCoins = Math.floor(remaining / coin);
            count += numCoins;
            remaining -= numCoins * coin;
        }
        if (remaining === 0) break;
    }
    
    return remaining === 0 ? count : -1;
}

// Program 4: Job Sequencing Problem
function jobSequencing(jobs) {
    // jobs: [[id, deadline, profit], ...]
    jobs.sort((a, b) => b[2] - a[2]); // Sort by profit
    
    const maxDeadline = Math.max(...jobs.map(j => j[1]));
    const schedule = new Array(maxDeadline).fill(null);
    let totalProfit = 0;
    let count = 0;
    
    for (let job of jobs) {
        const [id, deadline, profit] = job;
        
        for (let i = deadline - 1; i >= 0; i--) {
            if (schedule[i] === null) {
                schedule[i] = id;
                totalProfit += profit;
                count++;
                break;
            }
        }
    }
    
    return { jobs: schedule.filter(j => j !== null), profit: totalProfit, count };
}

// Program 5: Minimum Platforms Required
function minPlatforms(arrival, departure) {
    arrival.sort((a, b) => a - b);
    departure.sort((a, b) => a - b);
    
    let platforms = 1;
    let maxPlatforms = 1;
    let i = 1, j = 0;
    
    while (i < arrival.length && j < departure.length) {
        if (arrival[i] <= departure[j]) {
            platforms++;
            i++;
        } else {
            platforms--;
            j++;
        }
        maxPlatforms = Math.max(maxPlatforms, platforms);
    }
    
    return maxPlatforms;
}

// Program 6: Maximum Meetings in One Room
function maxMeetings(start, end) {
    const meetings = start.map((s, i) => [s, end[i], i]);
    meetings.sort((a, b) => a[1] - b[1]);
    
    const selected = [meetings[0][2]];
    let lastEnd = meetings[0][1];
    
    for (let i = 1; i < meetings.length; i++) {
        if (meetings[i][0] > lastEnd) {
            selected.push(meetings[i][2]);
            lastEnd = meetings[i][1];
        }
    }
    
    return selected.length;
}

// Program 7: Gas Station Problem
function canCompleteCircuit(gas, cost) {
    let totalGas = 0;
    let totalCost = 0;
    let currentGas = 0;
    let start = 0;
    
    for (let i = 0; i < gas.length; i++) {
        totalGas += gas[i];
        totalCost += cost[i];
        currentGas += gas[i] - cost[i];
        
        if (currentGas < 0) {
            start = i + 1;
            currentGas = 0;
        }
    }
    
    return totalGas >= totalCost ? start : -1;
}

// Program 8: Huffman Coding (Basic Structure)
class HuffmanNode {
    constructor(char, freq) {
        this.char = char;
        this.freq = freq;
        this.left = null;
        this.right = null;
    }
}

function huffmanCoding(chars, freq) {
    // This is a simplified version
    // Full implementation would build a tree
    const nodes = chars.map((c, i) => new HuffmanNode(c, freq[i]));
    nodes.sort((a, b) => a.freq - b.freq);
    
    while (nodes.length > 1) {
        const left = nodes.shift();
        const right = nodes.shift();
        const merged = new HuffmanNode(null, left.freq + right.freq);
        merged.left = left;
        merged.right = right;
        
        // Insert in sorted order
        let inserted = false;
        for (let i = 0; i < nodes.length; i++) {
            if (nodes[i].freq > merged.freq) {
                nodes.splice(i, 0, merged);
                inserted = true;
                break;
            }
        }
        if (!inserted) nodes.push(merged);
    }
    
    return nodes[0];
}

// Program 9: Minimum Cost to Connect Ropes
function minCostToConnectRopes(ropes) {
    const minHeap = [];
    
    for (let rope of ropes) {
        minHeap.push(rope);
    }
    minHeap.sort((a, b) => a - b);
    
    let totalCost = 0;
    
    while (minHeap.length > 1) {
        const first = minHeap.shift();
        const second = minHeap.shift();
        const cost = first + second;
        totalCost += cost;
        
        minHeap.push(cost);
        minHeap.sort((a, b) => a - b);
    }
    
    return totalCost;
}

// Program 10: Egyptian Fraction
function egyptianFraction(nr, dr) {
    const result = [];
    
    while (nr !== 0) {
        const x = Math.ceil(dr / nr);
        result.push(`1/${x}`);
        nr = nr * x - dr;
        dr = dr * x;
    }
    
    return result;
}

// Program 11: Maximum Product Subset
function maxProductSubset(arr) {
    const negatives = arr.filter(x => x < 0).sort((a, b) => a - b);
    const positives = arr.filter(x => x > 0);
    const zeros = arr.filter(x => x === 0);
    
    if (negatives.length % 2 === 1) {
        negatives.pop(); // Remove largest negative
    }
    
    const result = [...positives, ...negatives];
    return result.length > 0 ? result.reduce((a, b) => a * b, 1) : 0;
}

// Program 12: Maximum Sum of Non-Adjacent Elements
function maxSumNonAdjacent(arr) {
    let include = arr[0];
    let exclude = 0;
    
    for (let i = 1; i < arr.length; i++) {
        const newExclude = Math.max(include, exclude);
        include = exclude + arr[i];
        exclude = newExclude;
    }
    
    return Math.max(include, exclude);
}

// Test cases
console.log("Day 19 - Greedy Algorithms:");
console.log("Activity Selection:", activitySelection([1, 3, 0, 5, 8, 5], [2, 4, 6, 7, 9, 9]));
console.log("Fractional Knapsack:", fractionalKnapsack([10, 20, 30], [60, 100, 120], 50));
console.log("Min Coins:", minCoinsGreedy([1, 2, 5], 11));
console.log("Job Sequencing:", jobSequencing([[1, 4, 20], [2, 1, 10], [3, 1, 40], [4, 1, 30]]));
console.log("Min Platforms:", minPlatforms([900, 940, 950, 1100, 1500, 1800], [910, 1200, 1120, 1130, 1900, 2000]));
console.log("Max Meetings:", maxMeetings([1, 3, 0, 5, 8, 5], [2, 4, 6, 7, 9, 9]));
console.log("Gas Station:", canCompleteCircuit([1, 2, 3, 4, 5], [3, 4, 5, 1, 2]));
console.log("Min Cost Ropes:", minCostToConnectRopes([4, 3, 2, 6]));
console.log("Egyptian Fraction:", egyptianFraction(6, 14));
console.log("Max Product Subset:", maxProductSubset([-1, -1, -2, 4, 3]));
console.log("Max Sum Non-Adjacent:", maxSumNonAdjacent([5, 5, 10, 100, 10, 5]));
