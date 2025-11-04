// ==========================================
// DAY 75: SKIP LIST
// ==========================================

// Project: Skip List Implementation
class SkipListNode {
    constructor(value, level) {
        this.value = value;
        this.forward = Array(level).fill(null);
    }
}

class SkipList {
    constructor() {
        this.maxLevel = 16;
        this.level = 1;
        this.header = new SkipListNode(null, this.maxLevel);
    }
    
    randomLevel() {
        let level = 1;
        while (Math.random() < 0.5 && level < this.maxLevel) {
            level++;
        }
        return level;
    }
    
    search(target) {
        let current = this.header;
        
        for (let i = this.level - 1; i >= 0; i--) {
            while (current.forward[i] && current.forward[i].value < target) {
                current = current.forward[i];
            }
        }
        
        current = current.forward[0];
        return current && current.value === target ? current : null;
    }
    
    insert(value) {
        const update = Array(this.maxLevel).fill(null);
        let current = this.header;
        
        for (let i = this.level - 1; i >= 0; i--) {
            while (current.forward[i] && current.forward[i].value < value) {
                current = current.forward[i];
            }
            update[i] = current;
        }
        
        current = current.forward[0];
        if (!current || current.value !== value) {
            const newLevel = this.randomLevel();
            
            if (newLevel > this.level) {
                for (let i = this.level; i < newLevel; i++) {
                    update[i] = this.header;
                }
                this.level = newLevel;
            }
            
            const newNode = new SkipListNode(value, newLevel);
            for (let i = 0; i < newLevel; i++) {
                newNode.forward[i] = update[i].forward[i];
                update[i].forward[i] = newNode;
            }
        }
    }
}

console.log("Day 75 - Skip List");
