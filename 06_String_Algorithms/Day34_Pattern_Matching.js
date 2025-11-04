// ==========================================
// DAY 34: PATTERN MATCHING ALGORITHMS
// ==========================================

// Project 1: Rabin-Karp with Multiple Patterns
function rabinKarpMultiple(text, patterns) {
    const d = 256;
    const q = 101;
    const results = new Map();
    
    for (let pattern of patterns) {
        results.set(pattern, []);
    }
    
    for (let pattern of patterns) {
        const m = pattern.length;
        let h = 1;
        let p = 0;
        let t = 0;
        
        for (let i = 0; i < m - 1; i++) {
            h = (h * d) % q;
        }
        
        for (let i = 0; i < m; i++) {
            p = (d * p + pattern.charCodeAt(i)) % q;
            t = (d * t + text.charCodeAt(i)) % q;
        }
        
        for (let i = 0; i <= text.length - m; i++) {
            if (p === t) {
                let j = 0;
                for (; j < m; j++) {
                    if (text[i + j] !== pattern[j]) break;
                }
                if (j === m) {
                    results.get(pattern).push(i);
                }
            }
            
            if (i < text.length - m) {
                t = (d * (t - text.charCodeAt(i) * h) + text.charCodeAt(i + m)) % q;
                if (t < 0) t = t + q;
            }
        }
    }
    
    return results;
}

// Project 2: Z-Algorithm
function zAlgorithm(text, pattern) {
    const combined = pattern + '$' + text;
    const z = new Array(combined.length).fill(0);
    let left = 0, right = 0;
    
    for (let i = 1; i < combined.length; i++) {
        if (i <= right) {
            z[i] = Math.min(right - i + 1, z[i - left]);
        }
        
        while (i + z[i] < combined.length && 
               combined[z[i]] === combined[i + z[i]]) {
            z[i]++;
        }
        
        if (i + z[i] - 1 > right) {
            left = i;
            right = i + z[i] - 1;
        }
    }
    
    const result = [];
    for (let i = pattern.length + 1; i < combined.length; i++) {
        if (z[i] === pattern.length) {
            result.push(i - pattern.length - 1);
        }
    }
    
    return result;
}

console.log("Day 34 - Pattern Matching");
