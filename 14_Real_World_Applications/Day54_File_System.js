// ==========================================
// DAY 54: FILE SYSTEM DESIGN
// ==========================================

// Project: In-Memory File System
class FileSystem {
    constructor() {
        this.fs = {};
    }
    
    createPath(path, value) {
        const parts = path.split('/').filter(p => p);
        let current = this.fs;
        
        for (let i = 0; i < parts.length - 1; i++) {
            if (!current[parts[i]] || current[parts[i]].value !== undefined) {
                return false;
            }
            current = current[parts[i]];
        }
        
        const lastPart = parts[parts.length - 1];
        if (current[lastPart]) {
            return false;
        }
        
        current[lastPart] = { value };
        return true;
    }
    
    get(path) {
        const parts = path.split('/').filter(p => p);
        let current = this.fs;
        
        for (let part of parts) {
            if (!current[part]) {
                return -1;
            }
            current = current[part];
        }
        
        return current.value !== undefined ? current.value : -1;
    }
}

console.log("Day 54 - File System Design");
