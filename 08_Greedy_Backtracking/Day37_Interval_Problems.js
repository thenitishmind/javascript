// ==========================================
// DAY 37: INTERVAL PROBLEMS
// ==========================================

// Project 1: Non-overlapping Intervals
function eraseOverlapIntervals(intervals) {
    if (intervals.length <= 1) return 0;
    
    intervals.sort((a, b) => a[1] - b[1]);
    
    let count = 0;
    let end = intervals[0][1];
    
    for (let i = 1; i < intervals.length; i++) {
        if (intervals[i][0] < end) {
            count++;
        } else {
            end = intervals[i][1];
        }
    }
    
    return count;
}

// Project 2: Meeting Rooms
function canAttendMeetings(intervals) {
    intervals.sort((a, b) => a[0] - b[0]);
    
    for (let i = 1; i < intervals.length; i++) {
        if (intervals[i][0] < intervals[i - 1][1]) {
            return false;
        }
    }
    
    return true;
}

// Project 3: Meeting Rooms II
function minMeetingRooms(intervals) {
    const starts = intervals.map(i => i[0]).sort((a, b) => a - b);
    const ends = intervals.map(i => i[1]).sort((a, b) => a - b);
    
    let rooms = 0;
    let endIdx = 0;
    
    for (let start of starts) {
        if (start < ends[endIdx]) {
            rooms++;
        } else {
            endIdx++;
        }
    }
    
    return rooms;
}

// Project 4: Insert Interval
function insertInterval(intervals, newInterval) {
    const result = [];
    let i = 0;
    
    while (i < intervals.length && intervals[i][1] < newInterval[0]) {
        result.push(intervals[i]);
        i++;
    }
    
    while (i < intervals.length && intervals[i][0] <= newInterval[1]) {
        newInterval[0] = Math.min(newInterval[0], intervals[i][0]);
        newInterval[1] = Math.max(newInterval[1], intervals[i][1]);
        i++;
    }
    
    result.push(newInterval);
    
    while (i < intervals.length) {
        result.push(intervals[i]);
        i++;
    }
    
    return result;
}

console.log("Day 37 - Interval Problems");
