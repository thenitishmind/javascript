// ==========================================
// DAY 72: SUFFIX ARRAY
// ==========================================

// Project: Suffix Array Construction
function buildSuffixArray(s) {
    const n = s.length;
    const suffixes = [];
    
    for (let i = 0; i < n; i++) {
        suffixes.push({
            index: i,
            suffix: s.substring(i)
        });
    }
    
    suffixes.sort((a, b) => a.suffix.localeCompare(b.suffix));
    
    return suffixes.map(s => s.index);
}

// Project: Longest Common Prefix Array
function buildLCPArray(s, suffixArray) {
    const n = s.length;
    const lcp = Array(n).fill(0);
    const rank = Array(n);
    
    for (let i = 0; i < n; i++) {
        rank[suffixArray[i]] = i;
    }
    
    let k = 0;
    for (let i = 0; i < n; i++) {
        if (rank[i] === n - 1) {
            k = 0;
            continue;
        }
        
        const j = suffixArray[rank[i] + 1];
        while (i + k < n && j + k < n && s[i + k] === s[j + k]) {
            k++;
        }
        
        lcp[rank[i]] = k;
        if (k > 0) k--;
    }
    
    return lcp;
}

console.log("Day 72 - Suffix Array");
