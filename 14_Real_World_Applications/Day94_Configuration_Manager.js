// ==========================================
// DAY 94: CONFIGURATION MANAGER
// ==========================================

// Project: Configuration Manager with Validation
class ConfigManager {
    constructor() {
        this.config = new Map();
        this.schema = new Map();
        this.watchers = new Map();
    }
    
    defineSchema(key, validator, defaultValue) {
        this.schema.set(key, { validator, defaultValue });
        if (!this.config.has(key)) {
            this.config.set(key, defaultValue);
        }
    }
    
    set(key, value) {
        if (this.schema.has(key)) {
            const { validator } = this.schema.get(key);
            if (validator(value)) {
                const oldValue = this.config.get(key);
                this.config.set(key, value);
                
                if (this.watchers.has(key)) {
                    for (let watcher of this.watchers.get(key)) {
                        watcher(value, oldValue);
                    }
                }
            } else {
                throw new Error(`Invalid value for ${key}`);
            }
        } else {
            this.config.set(key, value);
        }
    }
    
    get(key) {
        return this.config.get(key);
    }
    
    watch(key, callback) {
        if (!this.watchers.has(key)) {
            this.watchers.set(key, []);
        }
        this.watchers.get(key).push(callback);
    }
}

console.log("Day 94 - Configuration Manager");
